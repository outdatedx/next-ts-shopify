import Link from "next/link";

import { siteName } from "~/lib/constants";

import styles from "./Footer.module.scss";

export function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<div className={styles.grid}>
					<div className={styles.brand}>
						<Link href="/" className={styles.logo}>
							{siteName}
						</Link>
					</div>

					<div className={styles.column}>
						<nav className={styles.links}>
							<Link href="/collections">Shop</Link>
							<Link href="/about">About</Link>
							<Link href="/contact">Contact</Link>
						</nav>
					</div>

					<div className={styles.column}>
						<nav className={styles.links}>
							<Link href="/policies/privacy-policy">Privacy</Link>
							<Link href="/policies/terms-of-service">Terms</Link>
							<Link href="/policies/shipping-policy">Shipping</Link>
							<Link href="/policies/refund-policy">Refunds</Link>
						</nav>
					</div>
				</div>

				<div className={styles.bottom}>
					<p className={styles.copyright}>
						© {currentYear} {siteName}. All rights reserved.
					</p>
				</div>
			</div>
		</footer>
	);
}
