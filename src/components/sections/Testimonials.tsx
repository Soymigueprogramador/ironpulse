import { motion, useReducedMotion } from "framer-motion";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import TestimonialCard from "../ui/TestimonialCard";
import PageSection from "../layout/PageSection";
import { testimonials } from "../../data/testimonials";

function Testimonials() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <PageSection id="testimonios" className="bg-slate-900/30">
      <Container>
        <SectionTitle
          eyebrow="Experiencias reales"
          title="Lo que dicen nuestros socios"
          description="Personas que eligieron IRONPULSE para entrenar, progresar y alcanzar sus objetivos."
        />

        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="h-full"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.45,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </div>
      </Container>
    </PageSection>
  );
}

export default Testimonials;