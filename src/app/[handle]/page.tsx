import { notFound } from "next/navigation";

import { SiteShell } from "~/components/layout/SiteShell";
import { siteName } from "~/lib/constants";
import { getPage } from "~/lib/shopify/api";

import styles from "./page.module.scss";

interface PageProps {
	params: Promise<{ handle: string }>;
}

export async function generateMetadata({ params }: PageProps) {
	const { handle } = await params;
	const page = await getPage(handle);

	if (!page) {
		return {
			title: `Page Not Found | ${siteName}`,
		};
	}

	return {
		title: `${page.seo?.title || page.title} | ${siteName}`,
		description: page.seo?.description || `Read ${page.title} on ${siteName}.`,
	};
}

export default async function GenericPage({ params }: PageProps) {
	const { handle } = await params;
	const page = await getPage(handle);

	if (!page) {
		return notFound();
	}

	return (
		<SiteShell>
			<main className={styles.main}>
				<div className={styles.container}>
					<h1 className={styles.title}>{page.title}</h1>
					<div
						className={styles.content}
						dangerouslySetInnerHTML={{ __html: page.body }}
					/>
				</div>
			</main>
		</SiteShell>
	);
}
