import { z } from "zod";

const filePreprocessor = z.preprocess((value) => {
    if (value instanceof FileList) {
        return value.item(0);
    }
    return value;
}, z.instanceof(File).optional());

export const applicationSchema = z.object({
    fullName: z.string().min(3, "Enter your full name"),
    email: z.string().email("Enter a valid email"),
    phone: z.string().min(10, "Enter a valid phone number"),
    dob: z.string().min(8, "Enter your date of birth"),
    nationalId: z.string().min(5, "Enter your national ID number"),
    applicationType: z.enum(["identity", "license", "tax", "other"]),
    department: z.string().min(2, "Select a department"),
    otherService: z.string().optional(),
    address: z.string().min(5, "Enter your address"),
    alternateAddress: z.string().optional(),
    pincode: z.string().min(4, "Enter your pincode"),
    country: z.string().min(2, "Enter your country"),
    notes: z.string().optional(),
    document: filePreprocessor.refine(
        (file) => !file || file.size <= 4 * 1024 * 1024,
        "File size must be under 4MB"
    ),
});
