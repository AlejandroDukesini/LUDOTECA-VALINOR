import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description }) => {
  return ( 
    <Helmet>
      <title>{`${title} | Valinor Ludoteca Cartago`}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
};

export default SEO;
