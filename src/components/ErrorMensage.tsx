import { type ReactNode } from 'react'
type ErrorMensageProps = {
    children: ReactNode
}

export default function ErrorMensage({children}: ErrorMensageProps) {
  return (
    <p className='bg-red-600 p-2 text-white font-bold text-sm text-center'>
        {children}
    </p>
  )
}
