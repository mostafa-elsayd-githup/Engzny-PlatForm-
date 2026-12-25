import UserProfile from "../../components/Client/userProfile/UserProfile";
import { useProfileUser } from "../../Hooks/client/useProfileForm/useGetProfileUser";

function MyAddress() {
  const { data, isPending } = useProfileUser();

  return (
    <section>
      <UserProfile user={data!} isPending={isPending} />
    </section>
  );
}

export default MyAddress;
