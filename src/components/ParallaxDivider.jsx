import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function ParallaxDivider({ image, text, sub }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])

  return (
    <div
      ref={ref}
      className="relative h-[320px] sm:h-[400px] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <motion.div
        style={{ y }}
        className="absolute inset-[-20%] bg-cover bg-center"
        initial={{ scale: 1.1 }}
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('${image}')` }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-[#0A0A0A]/75" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <div className="flex items-center gap-4 mb-4">
          <span className="h-px w-10 bg-[#C9A84C]" />
          <span className="text-[#C9A84C] text-sm">◆</span>
          <span className="h-px w-10 bg-[#C9A84C]" />
        </div>
        {text && (
          <h3 className="font-heading text-2xl sm:text-4xl font-bold text-[#F5F0E8] tracking-wide">
            {text}
          </h3>
        )}
        {sub && (
          <p className="font-body text-[#B0A99F] text-sm mt-3 max-w-xl">
            {sub}
          </p>
        )}
        <div className="flex items-center gap-4 mt-4">
          <span className="h-px w-10 bg-[#C9A84C]" />
          <span className="text-[#C9A84C] text-sm">◆</span>
          <span className="h-px w-10 bg-[#C9A84C]" />
        </div>
      </div>
    </div>
  )
}
