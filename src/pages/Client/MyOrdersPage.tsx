import FilterButtons from "../../components/Client/MyOrdersComponent/FilterButtons";
import ServicePage from "../../components/Client/MyOrdersComponent/servicePage";

function MyOrdersPage() {
  return (
    <section>
      <FilterButtons />
      <hr className="border border-(--border-color) my-5" />
      <ServicePage />
    </section>
  );
}

export default MyOrdersPage;
