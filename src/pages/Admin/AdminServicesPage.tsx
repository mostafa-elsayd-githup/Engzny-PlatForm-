import { useContext } from "react";
import ServicesCards from "../../components/Admin/AdminServicesComponet/ServicesCard";
import ServicesHeader from "../../components/Admin/AdminServicesComponet/ServicesHeader";
import AddServiceModal from "../../components/Admin/AdminServicesComponet/addNewService/Form";
import FormsContext from "../../context/ToggleForm";
import EditServiceModal from "../../components/Admin/AdminServicesComponet/addNewService/UpdataForm";

function AdminServicesPage() {
  const actionForm = useContext(FormsContext)?.actionForm;
  return (
    <div className="bg-(--card-surface) p-4 rounded-2xl flex flex-col gap-3 ">
      {actionForm === "add-service" && <AddServiceModal />}
      {actionForm === "edit-service"&& <EditServiceModal />}
      <ServicesHeader />
      <hr className="text-(--border-color)" />
      <ServicesCards />
    </div>
  );
}

export default AdminServicesPage;
