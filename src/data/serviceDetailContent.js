const makeFaqs = (questions) => questions.map(([question, answer]) => ({
  question,
  answer,
})).slice(0, 6)

export const serviceDetailContent = {
  seo: {
    challenges: [
      ['Low search visibility', 'Useful services can be hard to find when pages do not match how customers search.'],
      ['Technical friction', 'Indexing, speed, mobile usability, and site structure can prevent strong content from performing well.'],
      ['Unclear progress', 'Without regular reporting, it is difficult to see which search work is creating useful visits and enquiries.'],
    ],
    industries: ['Local and professional services', 'Healthcare and wellness', 'E-commerce and retail', 'Education and training', 'B2B and technology'],
    tools: ['Google Search Console', 'Google Analytics', 'Google Keyword Planner', 'Semrush', 'Ahrefs', 'Google PageSpeed Insights'],
    faqs: makeFaqs([
      ['How long does SEO take to show progress?', 'SEO is an ongoing process. Timing depends on your site, competition, technical condition, and the work prioritized. We review progress regularly and explain what is changing.'],
      ['Do you work on local SEO?', 'Yes. Local work can include location relevance, business information, Google Business Profile improvements, and pages that help nearby customers understand your services.'],
      ['Will you change our website?', 'We first audit the site and agree on priorities. Recommendations can cover technical fixes, page content, structure, and performance; implementation is scoped with you.'],
      ['How do you report SEO progress?', 'Reporting can cover organic visibility, rankings, relevant visits, technical work, and enquiries where tracking is available. We use the findings to set next priorities.'],
      ['Can SEO work alongside paid advertising?', 'Yes. SEO and paid campaigns can support different parts of your acquisition plan, and shared search insights can help both channels.'],
    ]),
  },
  aeo: {
    challenges: [
      ['Answers are hard to extract', 'Long or loosely structured pages can make it difficult for answer systems to identify clear, reliable responses.'],
      ['Questions go unanswered', 'Customers may be searching with specific questions that your current content does not address directly.'],
      ['Limited answer visibility', 'Without monitoring, brands have little context on how their expertise appears in answer-led search experiences.'],
    ],
    industries: ['Healthcare and wellness', 'Education and training', 'Professional services', 'B2B and technology', 'Consumer brands'],
    tools: ['Google Search Console', 'Google Trends', 'Google Keyword Planner', 'Structured data testing', 'Analytics reporting'],
    faqs: makeFaqs([
      ['What does Answer Engine Optimization involve?', 'AEO organizes useful, accurate content so search and answer platforms can understand the questions a page addresses and the expertise behind it.'],
      ['How is AEO different from SEO?', 'AEO focuses more directly on clear answers and question-led discovery. It works alongside technical, content, and authority foundations from SEO.'],
      ['Can you guarantee a featured snippet or AI answer?', 'No placement can be guaranteed. We improve clarity, structure, and relevance, then monitor available visibility signals and refine the content.'],
      ['Do you create FAQ content?', 'We can research real customer questions and develop concise responses that fit your expertise and the purpose of each page.'],
      ['How do you measure AEO work?', 'We review answer-oriented visibility where observable, organic performance, page engagement, and the quality of the questions covered.'],
    ]),
  },
  geo: {
    challenges: [
      ['Inconsistent brand facts', 'Conflicting descriptions across pages and sources can make it harder to understand who your business is and what it offers.'],
      ['Thin topic coverage', 'A few broad pages may not provide the depth and context needed to demonstrate expertise.'],
      ['Changing discovery patterns', 'Generative search is evolving, so brands need a measured way to review content and visibility signals.'],
    ],
    industries: ['B2B and technology', 'Healthcare and wellness', 'Professional services', 'Education and research', 'E-commerce and retail'],
    tools: ['Google Search Console', 'Google Analytics', 'Google Trends', 'Semrush', 'Content and entity audits'],
    faqs: makeFaqs([
      ['What is Generative Engine Optimization?', 'GEO improves how clearly your brand, services, and expertise are represented in content that generative search systems may interpret.'],
      ['How does GEO relate to AEO and SEO?', 'GEO overlaps with both. It builds on sound SEO foundations and clear answers while paying particular attention to brand context, entities, and generative discovery.'],
      ['Can GEO guarantee that an AI platform cites our business?', 'No. Generative results are controlled by third-party systems and can change. We focus on accurate information, useful content, and observable signals.'],
      ['What content is useful for GEO?', 'Clear service pages, well-supported expertise, consistent facts, and useful topic coverage give people and search systems better context about your business.'],
      ['How do you track GEO progress?', 'We review selected visibility and mention signals, site performance, and content coverage over time, then use the findings to guide updates.'],
    ]),
  },
  'social-media-marketing': {
    challenges: [
      ['Inconsistent publishing', 'Without a practical plan, brands can struggle to maintain a steady, recognizable presence across channels.'],
      ['Content that misses its audience', 'Formats and messages need to fit the platform and the people a business wants to reach.'],
      ['Engagement without learning', 'Tracking meaningful response and campaign outcomes helps turn activity into better future decisions.'],
    ],
    industries: ['Retail and e-commerce', 'Food and hospitality', 'Healthcare and wellness', 'Education and training', 'Professional and local services'],
    tools: ['Meta Business Suite', 'Meta Ads Manager', 'Instagram', 'Facebook', 'YouTube', 'Social analytics and reporting'],
    faqs: makeFaqs([
      ['Which social platforms should our business use?', 'We recommend channels based on your audience, offer, content capacity, and goals. The plan focuses on the platforms where your business can communicate consistently.'],
      ['Do you plan and create social content?', 'The scope can include strategy, calendars, platform-specific creative, campaign content, and publishing coordination. We confirm deliverables before work begins.'],
      ['Can you manage comments and messages?', 'Community management can be included in the agreed scope, with response guidance and escalation rules shaped around your brand.'],
      ['Is paid social included?', 'Paid campaign planning and management can be included when it fits your goals. We agree on media budgets and responsibilities separately.'],
      ['How do you measure social media performance?', 'We review relevant measures such as reach, engagement, clicks, and campaign outcomes, then use the findings to guide content and channel decisions.'],
    ]),
  },
  'performance-marketing': {
    challenges: [
      ['Spend without clear attribution', 'Incomplete conversion tracking can make it difficult to understand which campaigns contribute to enquiries or sales.'],
      ['Audience and message mismatch', 'Campaigns need relevant targeting, creative, and landing pages to turn attention into useful action.'],
      ['Results that do not guide decisions', 'Regular testing and clear reporting help teams decide what to adjust, maintain, or scale.'],
    ],
    industries: ['E-commerce and retail', 'Education and training', 'Healthcare and wellness', 'Real estate and local services', 'B2B and technology'],
    tools: ['Google Ads', 'Meta Ads Manager', 'Google Analytics', 'Google Tag Manager', 'Google Keyword Planner', 'Landing page analytics'],
    faqs: makeFaqs([
      ['Which advertising platforms do you manage?', 'Campaigns can include Google Ads and Meta Ads, selected according to your audience, offer, and objectives.'],
      ['What budget should we set aside for ads?', 'The right media budget depends on your market, goals, competition, and testing needs. We discuss a practical starting range before campaigns launch.'],
      ['Do you set up conversion tracking?', 'Tracking can be part of the scope. We identify meaningful actions, configure available measurement, and verify that campaign reporting reflects those actions.'],
      ['How often are campaigns optimized?', 'We review performance on an agreed cadence and make measured adjustments to targeting, creative, bids, budgets, or landing experiences.'],
      ['Can you guarantee a specific ROAS or number of leads?', 'No. Results depend on the offer, market, budget, tracking, and customer journey. We report transparently and use evidence to improve the campaign.'],
    ]),
  },
  'website-development': {
    challenges: [
      ['Visitors cannot find the next step', 'Unclear navigation and page structure can make it hard for customers to understand an offer or get in touch.'],
      ['A site that does not fit the brand', 'Design and content need to present a consistent, credible picture of the business across devices.'],
      ['Slow or awkward experiences', 'Performance, responsiveness, and accessibility affect how comfortably people can use a website.'],
    ],
    industries: ['Professional and local services', 'E-commerce and retail', 'Healthcare and wellness', 'Education and training', 'B2B and technology'],
    tools: ['Figma', 'HTML, CSS and JavaScript', 'React', 'Google PageSpeed Insights', 'Lighthouse', 'Content management tools'],
    faqs: makeFaqs([
      ['Will the website work on mobile devices?', 'Responsive behavior is planned as part of the build so pages and interactions adapt to common screen sizes.'],
      ['Can you build custom functionality?', 'Yes. We scope custom interfaces and features around your requirements, integrations, content, and technical constraints.'],
      ['Do we need to provide website content?', 'We agree on content responsibilities at the start. You can provide approved copy and assets, or request content support as part of the project scope.'],
      ['Can the new website support SEO?', 'We plan clear page structure, metadata, responsive behavior, and performance considerations that provide a sound foundation for search work.'],
      ['Do you provide support after launch?', 'Launch support and ongoing maintenance can be scoped to your needs, including agreed updates, monitoring, and fixes.'],
    ]),
  },
  'graphic-design-video-editing': {
    challenges: [
      ['Inconsistent visual identity', 'Creative that changes style from one channel to another can make a brand harder to recognize.'],
      ['Content does not fit its placement', 'Designs and edits need the right dimensions, pacing, and format for each platform or campaign.'],
      ['A message lost in the visuals', 'Strong creative gives information a clear order and keeps the main idea easy to understand.'],
    ],
    industries: ['Retail and e-commerce', 'Food and hospitality', 'Healthcare and wellness', 'Education and training', 'Professional services'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe Premiere Pro', 'Adobe After Effects', 'Figma', 'Platform-ready export tools'],
    faqs: makeFaqs([
      ['What design and video formats can you create?', 'The scope can include social graphics, campaign assets, short-form edits, promotional videos, motion graphics, and print-ready artwork.'],
      ['Can you follow our existing brand guidelines?', 'Yes. We use your approved brand assets and guidelines to keep new creative consistent, and can discuss identity updates if needed.'],
      ['Can you adapt creative for different platforms?', 'We prepare agreed versions for the placements and dimensions in your brief, while keeping the message and visual identity consistent.'],
      ['Can you add captions and motion graphics?', 'Captions, titles, and motion elements can be included when they support accessibility, clarity, or the intended viewing format.'],
      ['What files will we receive?', 'Final export formats and any editable source files are agreed in the project scope before production begins.'],
    ]),
  },
  videography: {
    solutions: [
      'Brand and promotional films',
      'Product and service videos',
      'Event and location coverage',
      'Interviews and customer stories',
      'Social media video content',
      'Pre-production and shot planning',
      'Editing and post-production',
    ],
    solutionDescriptions: [
      'Capture your people, purpose, and work in a polished film shaped around the story you want to tell.',
      'Show product features or service experiences through clear, purposeful visuals.',
      'Plan and film the atmosphere, details, and key moments at a relevant event or location.',
      'Record clear, natural conversations that help communicate experience and perspective.',
      'Create agreed short-form edits and formats for the social channels your audience uses.',
      'Align the concept, locations, shot list, schedule, and production requirements before filming.',
      'Shape footage with editing, color, sound, and graphics into the agreed final deliverables.',
    ],
    challenges: [
      ['A story that is difficult to picture', 'Video can help people see the people, process, product, or place behind a business.'],
      ['Limited footage for campaigns', 'A planned shoot can create reusable visuals for a website, social channels, and promotional activity.'],
      ['Unclear production requirements', 'Pre-production helps align the purpose, schedule, locations, and deliverables before filming begins.'],
    ],
    industries: ['Food and hospitality', 'Real estate and interiors', 'Healthcare and wellness', 'Education and training', 'Retail and product brands'],
    tools: ['Professional cameras and lenses', 'Lighting and audio equipment', 'Adobe Premiere Pro', 'Adobe After Effects', 'Color and sound tools'],
    faqs: makeFaqs([
      ['What types of videos can you produce?', 'Projects can include brand stories, promotional videos, product footage, interviews, and social-first content, depending on the brief.'],
      ['Do you help plan a video shoot?', 'Yes. Pre-production can cover the creative direction, shot list, schedule, location needs, and agreed deliverables.'],
      ['Can you film at our location?', 'Location planning is discussed during scoping. Access, travel, permissions, and production needs are confirmed before the shoot.'],
      ['Will you provide short edits for social media?', 'Platform-ready cutdowns can be included in the deliverables, with formats and durations agreed at the start.'],
      ['How long does video production take?', 'Timing depends on the concept, filming requirements, edit complexity, and review cycle. We share a schedule once the scope is clear.'],
    ]),
  },
}

export const strategicPrinciples = [
  { title: 'Start with the audience', text: 'Understand who the work needs to reach and what they need to know or do.' },
  { title: 'Choose focused priorities', text: 'Set a clear scope around the service, available resources, and business objectives.' },
  { title: 'Connect work to evidence', text: 'Use agreed measures and practical reviews to guide decisions as the work develops.' },
]

export const deliveryProcess = [
  { title: 'Discover', text: 'We learn about your business, audience, current activity, and goals.' },
  { title: 'Review', text: 'We assess the relevant channels, assets, requirements, and opportunities.' },
  { title: 'Plan', text: 'We agree the priorities, deliverables, timing, and measures for the work.' },
  { title: 'Deliver', text: 'We complete the agreed work and keep you informed as it progresses.' },
  { title: 'Learn and refine', text: 'We review outcomes together and identify useful next steps.' },
]
