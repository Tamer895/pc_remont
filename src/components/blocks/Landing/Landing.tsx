import { Button } from "../../ui/Button/Button"

export default function Landing() {
  return (
    <section className='w-full h-screen landing-bg'>
      <div className="w-full h-screen bg-black/70 flex items-center justify-center">

        <div className="w-[90%] md:w-4/5 pt-20 box-border">
            <div className="w-full flex flex-col max-md:items-center box-border">
                <h1 className="text-white font-bold text-4xl max-md:text-center md:text-6xl">Выездной компьютерный <br className="max-md:hidden" />ремонт в г. Москва</h1>
                <p className="text-white text-xl md:text-2xl max-md:text-center my-5">Мы устраняем проблемы на месте</p>

                <div className=" md:mt-7 flex">
                  <Button id="open-fullscreen-form" className="">Заказать звонок</Button>
                  <a href="#prices"><Button variant="outline" className="max-md:hidden ml-3">Узнать цену</Button></a>
                </div>
                
            </div>

            
            <div className="w-full md:w-4/5 flex md:flex-row md:justify-start flex-col mt-8 md:mt-16 box-border">
              
              <div className="w-full flex items-center my-3">
                <div className="w-16 h-16 font-bold rounded-full flex-shrink-0 flex items-center justify-center text-3xl text-white bg-[var(--primary-color)]">
                  30
                </div>
                  <p className="text-lg m-0 p-0 text-white ml-2">Минут нужно мастеру, чтобы приехать к вам</p>
               
              </div>

              <div className="w-full flex items-center my-3">
                <div className="w-16 h-16 font-bold rounded-full flex-shrink-0 flex items-center justify-center text-3xl text-white bg-[var(--primary-color)]">
                  60
                </div>
                  <p className="text-lg m-0 p-0 text-white ml-2">Минут в среднем занимает ремонт</p>
               
              </div>

              <div className="w-full flex items-center my-3">
                <div className="w-16 h-16 font-bold rounded-full flex-shrink-0 flex items-center justify-center text-2xl text-white bg-[var(--primary-color)]">
                  320
                </div>
                  <p className="text-lg m-0 p-0 text-white ml-2">руб — средний чек нашей мастерской</p>
                
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}
