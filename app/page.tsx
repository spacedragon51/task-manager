"use client";
import { useRouter } from 'next/navigation'
const Home = () => {
  const router = useRouter()
  const handledash = () => {
    router.push('/tasks')
  }

  return (
    <div className='max-w-100%  text-center relative top-90'>
      <h1 className='text-4xl font-bold'>Welcome to the Dashboard App</h1>
      <p className='mt-3 '>Manage your tasks, track analytics, and stay organized with our powerful dashboard.</p>
      <button className='relative mt-5 mb-3 bg-blue-500 w-55 h-10 rounded-lg text-center text-white hover:cursor-pointer' onClick={handledash}>Go to Dashboard</button>
    </div>

  )
}

export default Home;