import User from "./assets/user.jpg";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa"; 
import Emp1 from './assets/Greycaps.jpg'
import Emp2 from "./assets/sb.png";
import Emp3 from "./assets/Gimmense.png"
import { BlurFade } from "@/registry/magicui/blur-fade"

let App = ()=>{
  return(
    <>
      <div>
        <BlurFade delay={0.5} inView>
        <section className="max-w-2xl mx-auto mt-14">
          <div className="flex justify-center items-center">
              <div className="max-w-xl">
              <h1 className="font-black text-4xl">Hey! I am Mahesh Perla</h1>
              <p className="text-xl mt-2 text-neutral-700">Frontend Engineer and enjoys turning ideas into interactive web experiences.</p>
            </div>
            <img className="h-40 w-40 rounded-full object-center" src={User} alt="image borken" />
          </div>
          <div className="flex gap-2.5 text-xl text-neutral-300">
            <a href=""><FaXTwitter /></a>
            <a href=""><FaLinkedin /></a>
            <a href=""><FaInstagram /></a> 
          </div>
        </section>
        <section className="max-w-2xl mx-auto mt-12">
          <h1  className="font-black text-3xl">About Me</h1>
          <p className="mt-1 text-neutral-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, at repellendus voluptate officiis, error provident veritatis nihil in consequuntur debitis est praesentium eos illo fuga voluptatem totam id minima ut?</p>
        </section>
        <section className="max-w-2xl mx-auto mt-12">
          <h1  className="font-black text-3xl">Work Experience</h1>
          <p className="mt-1 text-neutral-600">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
          
          <div className="flex items-center justify-between">
              <div className="flex gap-2 mt-2 items-center">
              <img className="w-16 h-9 rounded-full" src={Emp1} alt="" />
                <div>
                  <p className="text-sm">Greycaps Pvt.Ltd</p>
                  <p className="text-xs">Associate Manager</p>
                </div>
              </div>
              <h2 className="text-neutral-500 font-light text-sm">June 2019 - May 2020</h2>
          </div>
          <div className="flex items-center mt-2 justify-between">
              <div className="flex gap-2 mt-2 items-center">
              <img className="w-14 h-8 rounded-full object-top" src={Emp2} alt="" />
                <div>
                  <p className="text-sm">SB software services</p>
                  <p className="text-xs">Marketing Associative</p>
                </div>
              </div>
              <h2 className="text-neutral-500 font-light text-sm">july 2021 - april 2022</h2>
          </div>
          <div className="flex items-center justify-between mt-2">
              <div className="flex gap-2 mt-2 items-center">
              <img className="w-14 h-8 object-bottom-right rounded-full" src={Emp3} alt="" />
                <div>
                  <p className="text-sm">Gimmensedata Pvt.Ltd</p>
                  <p className="text-xs">Email Marketing Associate</p>
                </div>
              </div>
              <h2 className="text-neutral-500 font-light text-sm">Nov 2024 - jan 2026</h2>
          </div>
        </section>
        <section className="max-w-2xl mx-auto mt-14 mb-20">
          <div>
            <h1  className="text-3xl font-black">Get in Touch</h1>
            <p className="text-neutral-500 text-base">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, saepe? Temporibus soluta reprehenderit exercitationem porro quisquam fugiat facere iure doloremque!</p>
             
          </div>
        </section>
        </BlurFade>
      </div>
    </>
  )
}
export default App;