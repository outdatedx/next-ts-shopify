import { SiteShell } from "~/components/layout/SiteShell";
import { siteName } from "~/lib/constants";

import styles from "./page.module.scss";

export const metadata = {
	title: `Contact | ${siteName}`,
	description: `Contact ${siteName} support.`,
};

export default function ContactPage() {
	return (
		<SiteShell>
			<main className={styles.main}>
				<div className={styles.container}>
					<h1 className={styles.title}>Contact</h1>

					<form className={styles.form}>
						<div className={styles.field}>
							<input
								type="text"
								name="name"
								placeholder="Name"
								className={styles.input}
								required
							/>
						</div>
						<div className={styles.field}>
							<input
								type="email"
								name="email"
								placeholder="Email"
								className={styles.input}
								required
							/>
						</div>

						<div className={styles.field}>
							<textarea
								name="message"
								rows={4}
								placeholder="Message"
								className={styles.textarea}
								required
							/>
						</div>

						<button type="submit" className={styles.button}>
							Send
						</button>
					</form>
				</div>
			</main>
		</SiteShell>
	);
}
