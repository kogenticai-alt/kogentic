import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const Meta = ({ title, description, keywords }) => {
  const location = useLocation();
  const baseUrl = window.location.origin;

  const canonical = `${baseUrl}${location.pathname}`;

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />

      {/* Canonical */}
      <link rel="canonical" href={canonical} />

      {/* Robots */}
      <meta name="robots" content="index, follow" />
    </Helmet>
  );
};

export default Meta;