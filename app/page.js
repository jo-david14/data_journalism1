import Couverture from "./components/Couverture";
import Hero from "./components/Hero";
import Producteurs from "./components/Producteurs";
import Transition2029 from "./components/Transition2029";
import Constat from "./components/Constat";
import Trajectoire from "./components/Trajectoire";
import SuperficieRendement from "./components/SuperficieRendement";
import CarteZones from "./components/CarteZones";
/*import ProfilAgricole from "./components/ProfilAgricole";*/
import ConditionsVie from "./components/ConditionsVie";
import PrixRiz from "./components/PrixRiz";
import Conclusion from "./components/Conclusion";

import Equipe from "./components/Equipe";

export default function Home() {
  return (
    <main>
      <Couverture />
      <Hero />
      <Producteurs />
      <Transition2029 />
      <Constat />
      <Trajectoire />
      <SuperficieRendement />
      <CarteZones />
      {/* <ProfilAgricole /> */}
      <ConditionsVie />
      <PrixRiz />
      <Conclusion />
      
      <Equipe />
    </main>
  );
}
