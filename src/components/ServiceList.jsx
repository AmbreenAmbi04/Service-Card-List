import {motion} from 'framer-motion';
import ServiceCard from './ServiceCard';

const ServiceList = () => {
return (
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  >
    <ServiceCard title="Website Development" description="I develop responsive websites." />
    <ServiceCard title="Website Designing" description="I design user-friendly websites." />
    <ServiceCard title="Prototyping & Wireframing" description="I make interactive & beautiful wireframes for websites." />
    <ServiceCard title="Baking Desserts" description="I bake sugar rich desserts." />
</motion.div>
);
};

export default ServiceList;