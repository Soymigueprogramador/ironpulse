import { motion, useReducedMotion } from "framer-motion";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import PlanCard from "../common/PlanCard";
import PageSection from "../layout/PageSection";
import { plans } from "../../data/plans";

function Plans() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <PageSection id="planes" className="bg-slate-900/30">
      <Container>
        <SectionTitle
          eyebrow="Nuestros planes"
          title="Elegí el plan que mejor se adapta a vos"
          description="Opciones flexibles para que puedas entrenar con todo lo que necesitás."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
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
              <PlanCard plan={plan} />
            </motion.div>
          ))}
        </div>
      </Container>
    </PageSection>
  );
}

export default Plans;