import { getBusiness, getUser } from "@/shared/selectors/getters";import { Business, User } from "@/shared/types/domain";
import { BusinessDetails } from "../types/business-details";




export function updateProfileDetails(
  businessId: string,
  details: {
    user: Pick<User, "fullName" | "email" | "phone" | "updatedAt">;
    business: Pick<Business, "name" | "category" | "phone" | "address" | "updatedAt">;
  },
) {
  const user = getUser(businessId);
  const business = getBusiness(businessId);
  if (!user || !business) return false;

  Object.assign(user, details.user);
  Object.assign(business, details.business);
  return true;
}

export function saveChanges(details: BusinessDetails, businessId: string, setHasChanges: (hasChanges: boolean) => void, setSaveMessage: (message: string) => void) {
  const updatedAt = new Date().toISOString();
  const saved = updateProfileDetails(businessId, {
    user: {
      fullName: details.fullName,
      email: details.email,
      phone: details.userPhone,
      updatedAt,
    },
    business: {
      name: details.businessName,
      category: details.category,
      phone: details.businessPhone,
      address: details.address,
      updatedAt,
    },
  });

  if (!saved) {
    setSaveMessage("Could not save profile details.");
    return;
  }

  setHasChanges(false);
  setSaveMessage("Saved to mock data for this session.");
}