import Image from "next/image";
import Link from "next/link";

import { SiteShell } from "~/components/layout/SiteShell";
import { siteName } from "~/lib/constants";
import { getAllCollections } from "~/lib/shopify/api";

import styles from "./page.module.scss";

export const metadata = {
	title: `Collections | ${siteName}`,
	description: `Browse all collections at ${siteName}.`,
};

export default async function CollectionsPage() {
	const collections = await getAllCollections();

	return (
		<SiteShell>
			<main className={styles.main}>
				<div className={styles.container}>
					<h1 className={styles.title}>Collections</h1>

					{collections.length > 0 ? (
						<div className={styles.grid}>
							{collections.map((collection) => (
								<Link
									key={collection.handle}
									href={`/collections/${collection.handle}`}
									className={styles.card}
								>
									<div className={styles.cardImageWrapper}>
										{collection.image ? (
											<Image
												src={collection.image.url}
												alt={collection.image.altText || collection.title}
												fill
												className={styles.cardImage}
												sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
											/>
										) : (
											<div className={styles.cardImagePlaceholder} />
										)}
									</div>
									<h2 className={styles.cardTitle}>{collection.title}</h2>
								</Link>
							))}
						</div>
					) : (
						<div className={styles.empty}>
							<p>No collections found.</p>
						</div>
					)}
				</div>
			</main>
		</SiteShell>
	);
}
