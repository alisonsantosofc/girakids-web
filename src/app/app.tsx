import { BicycleIcon, CarrotIcon, FarmIcon, OrangeIcon, PaletteIcon, SoccerBallIcon } from "@phosphor-icons/react";

import SVGs from "components/atoms/svgs";
import Button from "components/atoms/button";
import Card from "components/organisms/card";

const features = [
  {
    name: "Cores",
    description:
      "Sessão dedicada para o aprendizado das cores.",
    logo: PaletteIcon,
    route: "/colors",
    activeColor: "red",
  },
  {
    name: "Frutas",
    description: "Sessão dedicada para o aprendizado das frutas.",
    logo: OrangeIcon,
    route: "/fruits",
    activeColor: "orange",
  },
  {
    name: "Vegetais",
    description:
      "Sessão dedicada para o aprendizado dos vegetais.",
    logo: CarrotIcon,
    route: "/vegetables",
    activeColor: "green",
  },
  {
    name: "Esportes",
    description: "Sessão dedicada para o aprendizado de esportes.",
    logo: SoccerBallIcon,
    route: "/sports",
    activeColor: "black",
  },
  {
    name: "Objetos",
    description: "Sessão dedicada para o aprendizado de varios objetos.",
    logo: BicycleIcon,
    route: "/objects",
    activeColor: "blue",
  },
  {
    name: "Vida",
    description: "Sessão dedicada para o aprendizado sobre a vida.",
    logo: FarmIcon,
    route: "/life",
    activeColor: "yellow",
  },
];

function App() {
  return (
    <main>
      <header className="pt-16 z-10 relative max-w-screen-lg xl:max-w-screen-xl mx-auto">
        <h1 className="flex gap-4 text-6xl lg:text-7xl leading-none font-extrabold tracking-tight mb-8 sm:mb-10 text-purple-400">
          <div className="">
            <SVGs.Brand className="w-20 h-20" />
          </div>
          <div><span className="text-white">Girakids</span></div>
        </h1>
        <p className="max-w-screen-lg text-lg sm:text-2xl  text-white font-medium">
          Um aplicativo feito especialmente para os pequeninos.{" "}
        </p>
        <strong className="sm:text-lg block text-gray-200 font-bold mb-6 sm:mb-8">
          Aprender pode ser muito divertido!
        </strong>
        <div className="absolute top-12 right-12 opacity-20">
          <SVGs.Brand className="w-100 h-100" />
        </div>
      </header>
      <section className="max-w-screen-lg xl:max-w-screen-xl mx-auto">
        <div className="sm:flex sm:space-x-6 space-y-4 sm:space-y-0 items-center">
          <a href="https://github.com/jvidalv/vital">
            <Button>Começar Agora</Button>
          </a>
        </div>
      </section>
      <section className="max-w-screen-lg xl:max-w-screen-xl mx-auto grid grid-cols-10 gap-4 mt-4 mb-12">
        {features.map((props, index) => (
          <div key={index} className="col-span-10 sm:col-span-5">
            <Card
              title={props.name}
              description={props.description}
              Icon={props.logo}
              route={props.route}
              activeColor={props.activeColor}
            />
          </div>
        ))}
      </section>
      <footer className="pb-16 max-w-screen-lg xl:max-w-screen-xl mx-auto text-center text-gray-400 font-bold">
        <a href="https://github.com/alisonsantosofc">
          Alison Santos Dev @ {new Date().getFullYear()}
        </a>
      </footer>
    </main>
  );
}

export default App;
