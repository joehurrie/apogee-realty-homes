import { filterAndSortProperties } from '@/lib/property-filters';
import { isValidEmail, normalizeKenyanPhone } from '@/lib/validation';
import {
  APOGEE_EMAIL,
  APOGEE_PHONE_DISPLAY,
  APOGEE_WORKING_HOURS,
  formatKesPrice,
} from '@/lib/whatsapp';
import {
  KIAMBU_LOCATIONS,
  NAIROBI_LOCATIONS,
  PROPERTY_STATUS_LABELS,
  type BedroomOption,
  type ChatMessage,
  type ChatSavedContext,
  type Property,
  type PropertyType,
  type Region,
} from '@/types/property';

const ALL_KNOWN_LOCATIONS: Array<{ name: string; region: Region }> = [
  ...NAIROBI_LOCATIONS.map((name) => ({ name, region: 'Nairobi' as const })),
  ...KIAMBU_LOCATIONS.map((name) => ({ name, region: 'Kiambu' as const })),
];

export function extractContextFromMessage(
  message: string,
  current: ChatSavedContext
): Partial<ChatSavedContext> {
  const patch: Partial<ChatSavedContext> = {};
  const lower = message.toLowerCase();

  for (const loc of ALL_KNOWN_LOCATIONS) {
    if (lower.includes(loc.name.toLowerCase())) {
      patch.location = loc.name;
      patch.region = loc.region;
      break;
    }
  }

  if (!patch.region) {
    if (lower.includes('nairobi')) patch.region = 'Nairobi';
    else if (lower.includes('kiambu')) patch.region = 'Kiambu';
  }

  if (/\b(buy|purchase|for sale|invest|plot|title deed)\b/i.test(message)) {
    patch.listingType = 'sale';
    patch.intent = patch.intent ?? 'buy';
  } else if (/\b(rent|lease|to let|monthly)\b/i.test(message)) {
    patch.listingType = 'rent';
    patch.intent = patch.intent ?? 'rent';
  }

  if (/\b(manage|management|landlord|tenants|rent collection)\b/i.test(message)) {
    patch.intent = 'Property Management';
  } else if (/\b(consult|advisory|yield|due diligence|valuation)\b/i.test(message)) {
    patch.intent = 'Real Estate Consultation';
  } else if (/\b(view|viewing|visit|tour|inspect|inspection)\b/i.test(message)) {
    patch.intent = 'Site Viewing';
  }

  const typeMatches: Array<{ pattern: RegExp; value: PropertyType }> = [
    { pattern: /\b(apartment|flat|studio)\b/i, value: 'Apartment' },
    { pattern: /\b(townhouse|maisonette)\b/i, value: 'Townhouse' },
    { pattern: /\b(standalone|villa|bungalow|mansion|house)\b/i, value: 'Standalone Home' },
    { pattern: /\b(land|plot|acre)\b/i, value: 'Land' },
    { pattern: /\b(commercial|office|shop|warehouse)\b/i, value: 'Commercial' },
  ];
  for (const match of typeMatches) {
    if (match.pattern.test(message)) {
      patch.propertyType = match.value;
      break;
    }
  }

  if (/\bstudio\b/i.test(message)) {
    patch.bedrooms = 'Studio';
  } else {
    const bedMatch = message.match(/\b([1-5])(\+)?\s*(?:bed|bedroom|bedrooms|br)\b/i);
    if (bedMatch) {
      const count = Number.parseInt(bedMatch[1], 10);
      if (count >= 5 || bedMatch[2]) patch.bedrooms = '5+';
      else patch.bedrooms = String(count) as BedroomOption;
    }
  }

  // Budget extraction (e.g., 28M, 25 million, 150k, KES 48,000)
  const millionMatch = message.match(/(?:kes|ksh)?\s*(\d+(?:\.\d+)?)\s*(?:m|million)\b/i);
  const thousandMatch = message.match(/(?:kes|ksh)?\s*(\d+(?:\.\d+)?)\s*(?:k|thousand)\b/i);
  const plainKesMatch = message.match(/(?:kes|ksh)\s*([\d,]{5,})/i);

  if (millionMatch) {
    const num = Number.parseFloat(millionMatch[1]) * 1_000_000;
    if (Number.isFinite(num) && num > 0) {
      patch.budget = `Up to KES ${millionMatch[1]}M`;
      patch.maxPriceKes = Math.round(num * 1.15);
    }
  } else if (thousandMatch) {
    const num = Number.parseFloat(thousandMatch[1]) * 1_000;
    if (Number.isFinite(num) && num > 0) {
      patch.budget = `Up to KES ${thousandMatch[1]}K`;
      patch.maxPriceKes = Math.round(num * 1.15);
    }
  } else if (plainKesMatch) {
    const num = Number.parseInt(plainKesMatch[1].replace(/,/g, ''), 10);
    if (Number.isFinite(num) && num > 0) {
      patch.budget = `Around ${formatKesPrice(num)}`;
      patch.maxPriceKes = Math.round(num * 1.15);
    }
  }

  // Phone extraction
  const phoneCandidateMatch = message.match(/(?:\+?254|0)[\s-]?[17](?:[\s-]?\d){8}/);
  if (phoneCandidateMatch) {
    const normalized = normalizeKenyanPhone(phoneCandidateMatch[0]);
    if (normalized) {
      patch.phone = normalized;
    }
  }

  // Email extraction
  const emailMatch = message.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch && isValidEmail(emailMatch[0])) {
    patch.email = emailMatch[0].toLowerCase();
  }

  // Name extraction
  const explicitNameMatch = message.match(
    /(?:my name is|i am|i'm|this is|call me)\s+([A-Za-z][A-Za-z'’-]+(?:\s+[A-Za-z][A-Za-z'’-]+){0,2})/i
  );
  if (explicitNameMatch) {
    const candidate = explicitNameMatch[1]
      .replace(/\b(and|with|looking|interested|at|on|from)\b.*$/i, '')
      .trim();
    if (candidate.length >= 2) {
      patch.fullName = candidate;
    }
  } else if (!current.fullName && patch.phone) {
    // Handle concise messages like "Jane Mwangi, 0712345678"
    const beforePhone = message.split(/(?:\+?254|0)[\s-]?[17]/)[0]?.replace(/[,:-]+$/, '').trim();
    if (
      beforePhone &&
      /^[A-Za-z][A-Za-z'’-]+(?:\s+[A-Za-z][A-Za-z'’-]+){0,2}$/.test(beforePhone)
    ) {
      patch.fullName = beforePhone;
    }
  }

  if (!patch.intent && !current.intent) {
    if (patch.listingType === 'sale') patch.intent = 'Property Purchase';
    else if (patch.listingType === 'rent') patch.intent = 'Property Rental';
  }

  return patch;
}

export function findMatchingProperties(
  allProperties: Property[],
  context: ChatSavedContext
): Property[] {
  const activeOnly = allProperties.filter(
    (p) => p.status === 'AVAILABLE' || p.status === 'UNDER_OFFER'
  );

  const exactMatches = filterAndSortProperties(activeOnly, {
    region: context.region ?? 'ALL',
    location: context.location ?? 'ALL',
    listingType: context.listingType ?? 'ALL',
    propertyType: context.propertyType ?? 'ALL',
    bedrooms: context.bedrooms ?? 'ALL',
    maxPriceKes: context.maxPriceKes,
    sortBy: 'newest',
  });

  if (exactMatches.length > 0) {
    return exactMatches.slice(0, 4);
  }

  // Relax bedrooms/budget if too strict, keep location/listingType
  const relaxed = filterAndSortProperties(activeOnly, {
    region: context.region ?? 'ALL',
    location: context.location ?? 'ALL',
    listingType: context.listingType ?? 'ALL',
    sortBy: 'newest',
  });

  if (relaxed.length > 0) {
    return relaxed.slice(0, 4);
  }

  return activeOnly.filter((p) => p.isFeatured).slice(0, 3);
}

export interface LeadCapturePayload {
  fullName: string;
  phone: string;
  email?: string | null;
  intent: string;
  preferredLocation?: string | null;
  budgetRange?: string | null;
  timeline?: string | null;
  notes?: string | null;
}

export interface AgentTurnResult {
  reply: string;
  leadToCapture?: LeadCapturePayload;
}

function buildCatalogContextSummary(properties: Property[]): string {
  if (properties.length === 0) {
    return 'No active listings matched the current filter criteria.';
  }
  return properties
    .map(
      (p) =>
        `- ${p.title} | ${p.location}, ${p.region} | ${p.listingType.toUpperCase()} | ${formatKesPrice(p.priceKes, p.listingType)} | ${p.propertyType} | ${p.bedrooms} Bed | ${p.areaLabel} | Status: ${PROPERTY_STATUS_LABELS[p.status]} | URL: /properties/${p.slug}`
    )
    .join('\n');
}

function buildSystemInstruction(
  context: ChatSavedContext,
  matchedProperties: Property[],
  leadAlreadyCaptured: boolean
): string {
  return [
    'You are the 24/7 AI Real Estate Assistant for Apogee Realty Homes (Nairobi, Kenya).',
    'Tone: clear, helpful, concise, jargon-free.',
    `Official Contact: Phone/WhatsApp ${APOGEE_PHONE_DISPLAY}, Email ${APOGEE_EMAIL}, Hours: ${APOGEE_WORKING_HOURS}.`,
    'Services: Property Sales & Lettings, Property Management (tenant vetting, rent collection, statements, maintenance), and Real Estate Consultations (pricing, rental yields, title verification guidance, off-plan assessment).',
    'Trust rule: Never fabricate license numbers, testimonials, or properties not listed below.',
    `Current visitor context: ${JSON.stringify(context)}`,
    `Lead already captured in database: ${leadAlreadyCaptured ? 'YES' : 'NO'}`,
    'Matching live properties from Neon PostgreSQL:',
    buildCatalogContextSummary(matchedProperties),
    'Rules:',
    '1. Recommend relevant listings from the list above with clickable markdown links like [Property Title](/properties/slug).',
    '2. If the visitor expresses interest in viewing, buying, renting, landlord management, or a consultation and Name + Kenyan Phone (+254/07/01) have NOT been captured yet, politely ask for their Name, Phone/WhatsApp number, and optional Email.',
    '3. If Name and a valid Kenyan Phone number are already available and lead_captured is NO, invoke capture_client_lead immediately and confirm that their details have been logged for the Apogee team.',
  ].join('\n');
}

async function tryLlmWithToolCall(params: {
  apiKey: string;
  message: string;
  history: ChatMessage[];
  context: ChatSavedContext;
  matchedProperties: Property[];
  leadAlreadyCaptured: boolean;
}): Promise<AgentTurnResult | null> {
  const { apiKey, message, history, context, matchedProperties, leadAlreadyCaptured } =
    params;

  const systemPrompt = buildSystemInstruction(
    context,
    matchedProperties,
    leadAlreadyCaptured
  );

  const recentHistory = history.slice(-10).map((m) => ({
    role: m.role === 'assistant' ? 'assistant' : 'user',
    content: m.content,
  }));

  // Support Google Gemini API keys (AQ... and AIza...) or explicit LLM_PROVIDER=gemini
  const isGemini =
    apiKey.startsWith('AIza') ||
    apiKey.startsWith('AQ.') ||
    process.env.LLM_PROVIDER?.trim().toLowerCase() === 'gemini';

  if (isGemini) {
    // Gemini requires alternating user/model turns starting with a user message
    const normalizedTurns: Array<{ role: 'user' | 'model'; text: string }> = [];
    for (const item of [...recentHistory, { role: 'user', content: message }]) {
      const role = item.role === 'assistant' ? 'model' : 'user';
      const text = item.content.trim();
      if (!text) continue;
      if (normalizedTurns.length === 0 && role === 'model') continue;

      const prev = normalizedTurns[normalizedTurns.length - 1];
      if (prev && prev.role === role) {
        prev.text = `${prev.text}\n${text}`;
      } else {
        normalizedTurns.push({ role, text });
      }
    }

    const geminiContents = normalizedTurns.map((turn) => ({
      role: turn.role,
      parts: [{ text: turn.text }],
    }));

    const configuredModel = process.env.LLM_MODEL?.trim();
    const candidateModels = Array.from(
      new Set([
        ...(configuredModel ? [configuredModel] : []),
        'gemini-3.5-flash-lite',
        'gemini-3.5-flash',
        'gemini-3.1-flash-lite',
        'gemini-flash-latest',
      ])
    );

    interface GeminiGenerateResponse {
      candidates?: Array<{
        content?: {
          parts?: Array<{
            text?: string;
            functionCall?: { name?: string; args?: Record<string, unknown> };
          }>;
        };
      }>;
    }

    let data: GeminiGenerateResponse | null = null;

    for (const modelName of candidateModels) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          modelName
        )}:generateContent`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: geminiContents,
            tools: [
              {
                functionDeclarations: [
                  {
                    name: 'capture_client_lead',
                    description:
                      'Save a qualified client lead to Neon PostgreSQL once the visitor provides their name, valid Kenyan phone number, and property/service intent.',
                    parameters: {
                      type: 'OBJECT',
                      properties: {
                        fullName: { type: 'STRING' },
                        phone: { type: 'STRING' },
                        email: { type: 'STRING' },
                        intent: { type: 'STRING' },
                        preferredLocation: { type: 'STRING' },
                        budgetRange: { type: 'STRING' },
                        timeline: { type: 'STRING' },
                        notes: { type: 'STRING' },
                      },
                      required: ['fullName', 'phone', 'intent'],
                    },
                  },
                ],
              },
            ],
          }),
        }
      );

      if (response.ok) {
        data = (await response.json()) as GeminiGenerateResponse;
        break;
      }

      const errBody = await response.text().catch(() => '');
      console.error(
        `Gemini API error for ${modelName} (${response.status}):`,
        errBody.slice(0, 300)
      );

      // Retry next candidate model only on transient overload/rate-limit/unavailable errors
      if (response.status !== 429 && response.status !== 503 && response.status !== 500) {
        return null;
      }
    }

    if (!data) {
      return null;
    }

    const parts = data.candidates?.[0]?.content?.parts ?? [];
    let replyText = '';
    let leadToCapture: LeadCapturePayload | undefined;
    let invalidPhoneAttempt = false;

    for (const part of parts) {
      if (part.text) {
        replyText += (replyText ? '\n' : '') + part.text;
      }
      if (part.functionCall?.name === 'capture_client_lead' && part.functionCall.args) {
        const args = part.functionCall.args;
        const normalizedPhone = normalizeKenyanPhone(String(args.phone ?? ''));
        if (args.fullName && normalizedPhone) {
          leadToCapture = {
            fullName: String(args.fullName).trim(),
            phone: normalizedPhone,
            email: args.email ? String(args.email).trim() : null,
            intent: String(args.intent ?? context.intent ?? 'Property Enquiry').trim(),
            preferredLocation: args.preferredLocation
              ? String(args.preferredLocation).trim()
              : context.location ?? null,
            budgetRange: args.budgetRange
              ? String(args.budgetRange).trim()
              : context.budget ?? null,
            timeline: args.timeline ? String(args.timeline).trim() : context.timeline ?? null,
            notes: args.notes ? String(args.notes).trim() : null,
          };
        } else if (args.phone !== undefined) {
          invalidPhoneAttempt = true;
        }
      }
    }

    if (!replyText && leadToCapture) {
      const topMatch = matchedProperties[0]
        ? `\n\nYou can also view [${matchedProperties[0].title}](/properties/${matchedProperties[0].slug}) or choose a preferred slot on [Book a Viewing](/book-viewing?property=${matchedProperties[0].slug}).`
        : '';
      replyText = `Thank you, ${leadToCapture.fullName}. I have logged your ${leadToCapture.intent.toLowerCase()} details (${leadToCapture.phone}) for our Nairobi team to follow up during working hours (${APOGEE_WORKING_HOURS}). You can also reach us directly on WhatsApp at ${APOGEE_PHONE_DISPLAY}.${topMatch}`;
    } else if (!replyText && invalidPhoneAttempt) {
      replyText =
        'Please share a valid Kenyan phone or WhatsApp number (starting with +254, 07, or 01) along with your name so I can log your enquiry for our team.';
    }

    return replyText ? { reply: replyText, leadToCapture } : null;
  }

  // OpenAI-compatible endpoint
  const baseUrl = (
    process.env.LLM_API_BASE_URL?.trim() || 'https://api.openai.com/v1'
  ).replace(/\/+$/, '');
  const model = process.env.LLM_MODEL?.trim() || 'gpt-4o-mini';

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        ...recentHistory,
        { role: 'user', content: message },
      ],
      tools: [
        {
          type: 'function',
          function: {
            name: 'capture_client_lead',
            description:
              'Save a client lead to Neon PostgreSQL once the visitor shares their name, Kenyan phone number, and intent.',
            parameters: {
              type: 'object',
              properties: {
                fullName: { type: 'string' },
                phone: { type: 'string' },
                email: { type: 'string' },
                intent: { type: 'string' },
                preferredLocation: { type: 'string' },
                budgetRange: { type: 'string' },
                timeline: { type: 'string' },
                notes: { type: 'string' },
              },
              required: ['fullName', 'phone', 'intent'],
            },
          },
        },
      ],
    }),
  });

  if (!response.ok) return null;
  const data = (await response.json()) as {
    choices?: Array<{
      message?: {
        content?: string | null;
        tool_calls?: Array<{
          function?: { name?: string; arguments?: string };
        }>;
      };
    }>;
  };

  const choice = data.choices?.[0]?.message;
  if (!choice) return null;

  let leadToCapture: LeadCapturePayload | undefined;
  for (const call of choice.tool_calls ?? []) {
    if (call.function?.name === 'capture_client_lead' && call.function.arguments) {
      try {
        const args = JSON.parse(call.function.arguments) as Record<string, unknown>;
        const normalizedPhone = normalizeKenyanPhone(String(args.phone ?? ''));
        if (args.fullName && normalizedPhone) {
          leadToCapture = {
            fullName: String(args.fullName).trim(),
            phone: normalizedPhone,
            email: args.email ? String(args.email).trim() : null,
            intent: String(args.intent ?? context.intent ?? 'Property Enquiry').trim(),
            preferredLocation: args.preferredLocation
              ? String(args.preferredLocation).trim()
              : context.location ?? null,
            budgetRange: args.budgetRange
              ? String(args.budgetRange).trim()
              : context.budget ?? null,
            timeline: args.timeline ? String(args.timeline).trim() : context.timeline ?? null,
            notes: args.notes ? String(args.notes).trim() : null,
          };
        }
      } catch {
        // Ignore malformed JSON arguments
      }
    }
  }

  const replyText =
    choice.content?.trim() ||
    (leadToCapture
      ? `Thank you, ${leadToCapture.fullName}. I have logged your ${leadToCapture.intent.toLowerCase()} details (${leadToCapture.phone}) for our team to follow up.`
      : '');

  return replyText ? { reply: replyText, leadToCapture } : null;
}

function buildDeterministicReply(params: {
  message: string;
  context: ChatSavedContext;
  matchedProperties: Property[];
  leadAlreadyCaptured: boolean;
}): AgentTurnResult {
  const { message, context, matchedProperties, leadAlreadyCaptured } = params;
  const lower = message.toLowerCase();

  let leadToCapture: LeadCapturePayload | undefined;
  if (!leadAlreadyCaptured && context.fullName && context.phone) {
    leadToCapture = {
      fullName: context.fullName,
      phone: context.phone,
      email: context.email ?? null,
      intent: context.intent ?? 'Property Enquiry',
      preferredLocation: context.location ?? context.region ?? null,
      budgetRange: context.budget ?? null,
      timeline: context.timeline ?? null,
      notes: message,
    };
  }

  if (leadToCapture) {
    const listingSuggestion = matchedProperties[0]
      ? `\n\nYou can also review [${matchedProperties[0].title}](/properties/${matchedProperties[0].slug}) or schedule a direct visit on [Book a Viewing](/book-viewing?property=${matchedProperties[0].slug}).`
      : '';

    return {
      leadToCapture,
      reply: `Thank you, ${leadToCapture.fullName}. I have logged your contact details (${leadToCapture.phone}) and ${leadToCapture.intent.toLowerCase()} preferences for our Apogee Realty Homes team to follow up during working hours (${APOGEE_WORKING_HOURS}).${listingSuggestion}`,
    };
  }

  if (/\b(manage|management|landlord|rent collection|tenant vetting)\b/i.test(lower)) {
    return {
      reply: `We provide structured [Property Management](/property-management) across Nairobi—covering tenant vetting, rent collection with monthly statements, lease administration, and coordinated maintenance.\n\nIf you'd like our team to prepare management terms, please share your **Name**, **Phone/WhatsApp number**, and the **property location & unit count** (or submit them on our [Property Management](/property-management) page).`,
    };
  }

  if (/\b(consult|advisory|yield|due diligence|title|off-plan)\b/i.test(lower)) {
    return {
      reply: `Our [Real Estate Consultations](/consultations) cover pricing benchmarks, rental yield checks, off-plan risk review, and Kenyan title due diligence steps before you commit capital.\n\nWould you like me to log a consultation request? Just share your **Name** and **Phone/WhatsApp number** along with your target location and budget.`,
    };
  }

  if (/\b(contact|phone|whatsapp|hours|location|where are you|office)\b/i.test(lower)) {
    return {
      reply: `Apogee Realty Homes operates across Nairobi, Kenya.\n- Phone & WhatsApp: ${APOGEE_PHONE_DISPLAY}\n- Email: ${APOGEE_EMAIL}\n- Hours: ${APOGEE_WORKING_HOURS}\n\nYou can also browse verified homes on [Properties](/properties) or schedule a visit on [Book a Viewing](/book-viewing).`,
    };
  }

  const lines: string[] = [];

  if (matchedProperties.length > 0) {
    const contextDesc = [
      context.bedrooms ? `${context.bedrooms} bedroom` : null,
      context.propertyType?.toLowerCase(),
      context.location ? `in ${context.location}` : context.region ? `in ${context.region}` : null,
      context.budget ? `(${context.budget})` : null,
    ]
      .filter(Boolean)
      .join(' ');

    lines.push(
      contextDesc
        ? `Here are active listings matching ${contextDesc}:`
        : 'Here are current verified listings across Nairobi:'
    );

    for (const p of matchedProperties.slice(0, 3)) {
      lines.push(
        `- [${p.title}](/properties/${p.slug}) — ${p.location} · ${formatKesPrice(
          p.priceKes,
          p.listingType
        )} (${PROPERTY_STATUS_LABELS[p.status]})`
      );
    }
  } else {
    lines.push(
      'I can help you explore verified properties across Nairobi including Kilimani, Westlands, Lavington, Kileleshwa, Runda, Karen, and Syokimau.'
    );
  }

  if (!leadAlreadyCaptured) {
    if (context.phone && !context.fullName) {
      lines.push(
        `Thanks for sharing ${context.phone}. Could you share your **full name** as well so our team can log your enquiry and follow up?`
      );
    } else if (context.fullName && !context.phone) {
      lines.push(
        `Thanks, ${context.fullName}. Please share your **Kenyan phone/WhatsApp number** (+254 or 07...) and optional email so we can confirm availability and viewing times.`
      );
    } else {
      lines.push(
        'If you would like to arrange a site viewing or receive tailored options, share your **Name** and **Phone/WhatsApp number** (plus preferred location and budget) and I will log your brief for our team.'
      );
    }
  }

  return { reply: lines.join('\n\n') };
}

export async function runChatAssistantTurn(params: {
  message: string;
  history: ChatMessage[];
  context: ChatSavedContext;
  allProperties: Property[];
  leadAlreadyCaptured: boolean;
}): Promise<AgentTurnResult> {
  const { message, history, context, allProperties, leadAlreadyCaptured } = params;
  const matchedProperties = findMatchingProperties(allProperties, context);

  const apiKey = process.env.LLM_API_KEY?.trim();
  if (apiKey) {
    try {
      const llmResult = await tryLlmWithToolCall({
        apiKey,
        message,
        history,
        context,
        matchedProperties,
        leadAlreadyCaptured,
      });
      if (llmResult) {
        return llmResult;
      }
    } catch (error) {
      console.error('LLM chat fallback triggered:', error);
    }
  }

  return buildDeterministicReply({
    message,
    context,
    matchedProperties,
    leadAlreadyCaptured,
  });
}
