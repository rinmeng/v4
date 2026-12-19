// RM stripes. The letters are redrawn from the RIN/M logo and share the bars' slant.
export default function RmMark({ className }: { className?: string }) {
  return (
    <svg viewBox='0 0 844 440' role='img' aria-label='RM' className={className}>
      <g transform='translate(163.54 0) skewX(-20.39)'>
        <path className='fill-black dark:fill-accent' d='M0 0H342V440H0Z' />
        <path className='fill-primary' d='M340 0H680V440H340Z' />
        <path
          className='fill-white'
          fillRule='evenodd'
          transform='translate(72.34 244) scale(0.26182)'
          d='M0 0H541A206 206 0 0 1 625 394L744 550H512L410 414H217V550H0ZM217 155V250H481A47.5 47.5 0 0 0 481 155Z'
        />
        <path
          className='fill-white'
          transform='translate(383.08 244) scale(0.27119)'
          d='M0 0H260L467 267L676 0H936V531H727V250L521 531H411L206 250V531H0Z'
        />
      </g>
    </svg>
  )
}
