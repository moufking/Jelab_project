"use client";

import { BsArrowDownRight } from "react-icons/bs";
import Link from "next/link";

const services = [
  {
    num: "01",
    title: "Développement Web",
    description:
      "Conception à la réalisation de sites internet modernes et fonctionnels. Spécialisé dans les solutions sur mesure pour répondre aux besoins uniques, tout en garantissant une expérience utilisateur optimale.",
    href: "",
  },
  {
    num: "02",
    title: "Mentorat pour développeur",
    description:
      "Accompagnement personnalisé pour développeurs souhaitant améliorer leurs compétences techniques et leur carrière. Conseils pratiques, retour d'expérience et support continu pour vous aider à atteindre vos objectifs professionnels et à surmonter les défis techniques",
    href: "",
  },
  {
    num: "03",
    title: "Formation sur divers sujet",
    description:
      "Des formations sur mesure couvrant un large éventail de sujets, allant des technologies de développement web aux outils de productivité.",
    href: "",
  },
  {
    num: "04",
    title: "Développement Personenl ",
    description:
      "Pour améliorer votre bien-être et votre efficacité professionnelle.",
    href: "",
  },
];

import { motion } from "framer-motion";

const Services = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-[60px]"
        >
          {services.map((service, index) => {
            return (
              <div
                key={index}
                className="flex-1 flex flex-col justify-center gap-6 group"
              >
                {/* top */}
                <div className="w-full flex justify-between items-center">
                  <div className="text-5xl font-extrabold text-outline text-transparent group-hover:text-outline-hover transition-all duration-500">
                    {service.num}
                  </div>
                  <Link
                    href={service.href}
                    className="w-[70px] h-[70px] rounded-full bg-white group-hover:bg-accent transition-all duration-500 flex justify-center items-center hover:-rotate-45"
                  >
                    <BsArrowDownRight className="text-primary text-3xl" />
                  </Link>
                </div>
                {/* title */}
                <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500">
                  {service.title}
                </h2>
                {/* description */}
                <p className="text-white/60">{service.description}</p>
                {/* border */}
                <div className="border-b border-white/20 w-full"></div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
