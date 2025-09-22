import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="max-w-3xl text-center bg-white rounded-2xl shadow-lg p-8">
        <Image
          src="/creativesphere.jpg"
          alt="CreativeSphere Logo"
          width={150}
          height={150}
          className="mx-auto rounded-full"
        />
        <h1 className="text-4xl font-bold mt-4">Welcome to CreativeSphere</h1>
        <p className="mt-2 text-gray-600">
          Your hub for creative ideas, design inspiration, and digital solutions.
        </p>

        <h2 className="mt-6 text-2xl font-semibold">Our Services</h2>
        <ul className="mt-2 text-gray-700 list-disc list-inside">
          <li>Graphic & Web Design</li>
          <li>Branding & Identity</li>
          <li>Digital Marketing Ideas</li>
          <li>Creative Consultation</li>
        </ul>

        <button className="mt-6 bg-purple-500 text-white px-6 py-2 rounded-full hover:bg-purple-600">
          Learn More
        </button>
      </div>
    </main>
  );
}
