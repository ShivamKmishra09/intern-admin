import AddressForm from "@/components/address/Address";
import Organization from "@/components/Organization/Organization";
import { Button } from "@trumio/trumio-design-system";

const OrganizationDetails = () => {
  return (
    <div className="flex flex-col gap-5">
      <Organization />
      <AddressForm />
      <div className="flex justify-end w-full">
        <Button variant="primary" className="w-fit bg-[#4294D1]">
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default OrganizationDetails;
