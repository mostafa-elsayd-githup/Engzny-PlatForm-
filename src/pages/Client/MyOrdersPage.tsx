import FilterButtons from "../../components/Client/MyOrdersComponent/FilterButtons";
import ServicesCards from "../../components/Client/MyOrdersComponent/ServicesCards";

function MyOrdersPage() {
  return (
    <section>
      <FilterButtons />
      <hr className="border border-(--border-color) my-5" />
      <ServicesCards />
    </section>
  );
}

export default MyOrdersPage;
