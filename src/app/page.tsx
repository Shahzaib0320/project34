import Image from 'next/image'
import profileImg from '../assets/profile.jpg'

const Home = () => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-8 max-w-xl w-full text-center backdrop-blur-lg">
      <Image
        src={profileImg}
        alt="Profile"
        width={300}
        height={320}
        className="mx-auto rounded-full mb-4"
      />
      <h1 className="text-3xl font-bold mb-2">Hi, I'm Ali</h1>
      <p className="text-gray-600">Welcome to my portfolio-style site built with Next.js, TypeScript & Tailwind CSS.</p>
    </div>
  )
}

export default Home
