import {motion} from 'framer-motion';

const ServiceCard = ({title, description}) => {
return (
    <motion.div 
    style={{ display: "flex", flexDirection: "column", marginLeft: "20px" }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
        <motion.h2 style={{ color: "purple" }}>{title}</motion.h2>
        <motion.p style={{ color: "#C71585", fontSize: "20px" }}>{description}</motion.p>
    </motion.div>
)
}

export default ServiceCard;