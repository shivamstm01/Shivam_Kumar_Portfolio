import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://shivam-kumar-portfolio-lyart.vercel.app';

interface SEOProps {
    title: string;
    description: string;
    image?: string;
    url?: string;
    keywords?: string;
}

const SEO = ({ title, description, image, url, keywords }: SEOProps) => {
    const { pathname } = useLocation();
    const fullImage = image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : '';
    const fullUrl = url ? (url.startsWith('http') ? url : `${SITE_URL}${url}`) : `${SITE_URL}${pathname}`;

    return (
        <Helmet>
            {/* Basic */}
            <title>{`${title} | Shivam Kumar`}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            <link rel="canonical" href={fullUrl} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="Shivam Kumar" />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            {fullImage && <meta property="og:image" content={fullImage} />}

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={fullUrl} />
            <meta property="twitter:title" content={title} />
            <meta property="twitter:description" content={description} />
            {fullImage && <meta property="twitter:image" content={fullImage} />}
        </Helmet>
    );
};

export default SEO;
