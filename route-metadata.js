const pageMetadata = {
  '/about': {
    title: 'About Us | Sage GFX Digital Marketing Team in Chennai',
    description: 'Get to know more about Sage GFX Digital Solutions, a Chennai-based digital marketing team providing SEO, Google Ads, social media marketing, and web development services.',
  },
  '/services': {
    title: 'Digital Marketing Services in Chennai | Sage GFX',
    description: 'Explore digital marketing services in Chennai from Sage GFX. Get SEO, Google Ads, social media marketing, website development and creative solutions for your business.',
  },
  '/our-projects': {
    title: 'Our Projects & Client Work | Sage GFX Digital Solutions',
    description: 'Explore Sage GFX projects across digital marketing, SEO, website development, social media and creative design. Discover our work across different industries.',
  },
  '/case-studies': {
    title: 'Digital Marketing Case Studies & Results | Sage GFX',
    description: 'See how Sage GFX helps businesses improve Google Business Profile visibility, attract more local customers and generate enquiries through local SEO.',
  },
  '/careers': {
    title: 'Careers at Sage GFX | Digital Marketing Jobs in Chennai',
    description: 'Explore digital marketing jobs in Chennai at Sage GFX. Join our team, develop your skills and work on projects across SEO, Google Ads, social media and more.',
  },
  '/contact': {
    title: 'Contact Sage GFX | Digital Marketing Agency in Chennai',
    description: 'Contact Sage GFX, a digital marketing agency in Chennai, to discuss SEO, Google Ads, social media marketing and website development for your business.',
  },
}

export function applyRouteMetadata(html, requestPath) {
  const pathname = requestPath.split('?')[0].replace(/\/$/, '') || '/'
  const canonicalPath = pathname === '/about-us' || pathname === '/portfolio' ? (pathname === '/about-us' ? '/about' : '/our-projects') : pathname
  const metadata = pageMetadata[canonicalPath]
  if (!metadata) return html

  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${metadata.title.replace(/&/g, '&amp;')}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/, `$1${metadata.description}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/?>)/, `$1${metadata.title.replace(/&/g, '&amp;')}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/?>)/, `$1${metadata.description}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*("\s*\/?>)/, `$1https://sagegfx.com${canonicalPath}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*("\s*\/?>)/, `$1${metadata.title.replace(/&/g, '&amp;')}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/?>)/, `$1${metadata.description}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, `$1https://sagegfx.com${canonicalPath}$2`)
}
