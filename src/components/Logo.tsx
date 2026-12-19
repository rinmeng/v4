import Image from 'next/image'
import logoDark from '@/assets/rmlogov2.png'
import logoLight from '@/assets/rmlogov2-light.png'
import { cn } from '@/lib/utils'

// The light version keeps the red and swaps the silver letters for near-black.
export default function Logo({ className }: { className?: string }) {
  return (
    <>
      <Image
        src={logoLight}
        alt='rin meng logo'
        className={cn('h-auto dark:hidden', className)}
      />
      <Image
        src={logoDark}
        alt='rin meng logo'
        className={cn('hidden h-auto dark:block', className)}
      />
    </>
  )
}
