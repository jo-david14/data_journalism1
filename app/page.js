import Couverture from "./components/Couverture";
import Hero from "./components/Hero";
import Producteurs from "./components/Producteurs";
import Constat from "./components/Constat";
import SuperficieRendement from "./components/SuperficieRendement";
import CarteZones from "./components/CarteZones";
/*import ProfilAgricole from "./components/ProfilAgricole";*/
import PrixRiz from "./components/PrixRiz";
import Conclusion from "./components/Conclusion";

import Equipe from "./components/Equipe";

export default function Home() {
  return (
    <main>
      <Couverture />
     
      <Constat />
      <SuperficieRendement />
      <CarteZones />
      {/* <ProfilAgricole /> */}
      <Producteurs />
      <PrixRiz />
      <Conclusion />
      
      <Equipe />
    </main>
  );
}
