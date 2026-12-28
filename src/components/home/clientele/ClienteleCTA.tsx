import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./ClienteleSection.module.css";

export function ClienteleCTA() {
  return (
    <Link href="/distributor-enquiry" className={styles.cta}>
      OEM &amp; Distributor Enquiries <ArrowRight aria-hidden="true" size={18} />
    </Link>
  );
}
