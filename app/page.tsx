import Link from "next/link";
import Image from 'next/image';

export default function Home() {
  return <main className="bg-ElPaso min-h-screen">
    {/* todo: Navigation Bar */}
    <nav className="flex justify-center w-full h-min py-4 fixed top-0 z-50">
      <ul className="relative min-w-6/12 max-w-xl w-full">
        <span className="bg-Camouflage h-3 w-full absolute bottom-0 z-0"></span>
        <span className="flex justify-between text-xl lg:text-3xl px-5">
          <Link href="" className='text-Rajah z-1 hover:text-Koromiko'>Home</Link>
          <Link href='#about_me' className="text-Rajah z-1 hover:text-Koromiko">About Me</Link>
          <Link href='#my_work' className="text-Rajah z-1 hover:text-Koromiko">My Work</Link>
          <Link href='#contact_me' className="text-Rajah z-1 hover:text-Koromiko">Contact Me</Link>
        </span>
      </ul>
    </nav>

    {/* todo: Hero Section */}
    <section className="grid grid-cols-2 h-screen">
      <span className="flex flex-col justify-center items-center">
        <h1 className="text-Rajah text-3xl lg:text-5xl w-4/7">Hi, I am <span className="text-Koromiko">Lamek Abraha</span></h1>
        <p className="text-Rajah text-xl lg:text-4xl w-4/7">I am a student at Sheffield Hallam University, studying <span className="text-Koromiko">Software Engineering</span></p>
      </span>
      <span className="flex justify-center items-center">
        <Image src='/Avatar.png' alt="profile icon" width={200} height={200} loading="eager" className="lg:w-lg lg:h-auto" />
      </span>
    </section>
    {/* todo: About Section */}
    <section className="h-screen bg-Camouflage py-10 lg:py-15 relative" id='about_me'>
      <h1 className="text-Koromiko text-2xl text-center lg:text-5xl pb-5 lg:pb-7.5">About Me</h1>
      <span className="flex flex-col">
        <p className="w-8/12 px-7.5 lg:text-4xl">
          I am a Sheffield Hallam University undergraduate in Software Engineering, focused on building high-quality, data-driven digital ecosystems. In my time at university, I have been mastering the skill of building robust backend logic with user-centric design. <br />
          My approach to engineering is grounded in discipline and precision. Whether I am mapping out user stories for a real-world client, developing a full-stack dashboard, or designing automated systems, I focus on writing production-grade code that solves actual operational pain points. I treat software development not just as a technical task, but as a way to drive measurable efficientcy and digital transformation. <br />

          Core Toolkits:
        </p>
        <ul className="list-disc list-inside w-8/12 px-7.5 lg:text-4xl">
          <li className="list-item">
            <strong className="text-Rajah">Frontend:</strong> React.Js, Next.Js, UI/UX Design
          </li>
          <li>
            <strong className="text-Rajah">Backend & Data:</strong> Flask, SQL, Excel, Data Analytics & Cleaning
          </li>
          <li>
            <strong className="text-Rajah">Methodology:</strong> Agile User Stories, Process Mapping, LSEPI (Legal, Social, Ethical, Professional Issues) Compliance
          </li>
        </ul>
      </span>
      <span className="absolute bottom-0 right-0">
        <Image src='/Rectangle.png' alt='Lamek Abraha' width='500' height='500' className='w-auto h-screen' loading="eager"></Image>
      </span>
    </section>
    {/* todo: Projects Section */}
    <section className="h-screen bg-ElPaso py-10 lg:py-15" id='my_work'>
      <h1 className='text-center text-Koromiko text-2xl lg:text-5xl'>My Work</h1>
      <span className="grid grid-cols-3 grid-rows-2">

      </span>
    </section>
    {/* todo: Contact Section */}
    <section className="h-full bg-Camouflage py-10 lg:py-15 item-center" id='contact_me'>
      <h1 className='text-center text-Koromiko text-2xl lg:text-5xl pb-2 lg:pb-7.5'>Contact Me</h1>
      <h2 className="text-center text-Rajah text-xl lg:text-4xl pb-2 lg:pb-7.5">Lets Build Something Together</h2>
      <span className="flex justify-center gap-10">
        <Link href='mailto:lamekabraha@gmail.com' className="text-Rajah text-xl lg:text-4xl"><Image src='/email_icon.png' alt='Email' width={50} height={50} className="lg:w-20 lg:h-20"/></Link>
        <Link href='https://github.com/LamekAbraha' target='_blank' className="text-Rajah text-xl lg:text-4xl"><Image src='/github_icon.png' alt='GitHub Profile' width={50} height={50} className="lg:w-20 lg:h-20"/></Link>
        <Link href='https://www.linkedin.com/in/lamek-abraha-4700701b3/' target='_blank' className="text-Rajah text-xl lg:text-4xl"><Image src='/linkedin_icon.png' alt='LinkedIn Profile' width={50} height={50} className="lg:w-20 lg:h-20"/></Link>
      </span>
    </section>
  </main>;



  // TODO:Project Idea: Mobile app that allows you to search within YT channels and returns video links able to be sorted by date etc opens on the default yt app when cliicked 
}