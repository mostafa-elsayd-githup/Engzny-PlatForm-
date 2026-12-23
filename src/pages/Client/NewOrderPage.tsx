import { useContext } from "react";
import WelcomeComponent from "../../components/Client/NewOrderComponent/ClientWelcomeComponent/WelcomeComponent";
import Cards from "../../components/Client/NewOrderComponent/ServicesCardsComponent/Cards";
import FormsContext from "../../context/ToggleForm";
import ConfirmServiceOrderModal from "../../components/Forms/client/ConfirmServiceOrder";

function NewOrderPage() {
  const actionForm = useContext(FormsContext)?.actionForm;
  return (
    <section>
      <WelcomeComponent />
      {actionForm === "Order-Confirm" && <ConfirmServiceOrderModal />}
      <hr className="border-(--border-color) my-8" />
      <Cards />
    </section>
  );
}

export default NewOrderPage;
