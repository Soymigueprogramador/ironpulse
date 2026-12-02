import { motion, useReducedMotion } from "framer-motion";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import PageSection from "../layout/PageSection";
import TrainerCard from "../common/TrainerCard";
import { trainers } from "../../data/trainers";

function Trainers() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <PageSection id="entrenadores">
      <Container>
        <SectionTitle
          eyebrow="Nuestro equipo"
          title="Entrenadores que te acompañan en cada paso"
          description="Profesionales preparados para ayudarte a entrenar de forma segura y alcanzar tus objetivos."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 16 }
              }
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
              <TrainerCard trainer={trainer} />
            </motion.div>
          ))}
        </div>
      </Container>
    </PageSection>
  );
}

export default Trainers;