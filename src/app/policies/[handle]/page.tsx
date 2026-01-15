import { notFound } from "next/navigation";

import { SiteShell } from "~/components/layout/SiteShell";
import { siteName } from "~/lib/constants";
import { getShopPolicies } from "~/lib/shopify/api";

import styles from "./page.module.scss";

interface PolicyPageProps {
	params: Promise<{ handle: string }>;
}

export async function generateMetadata({ params }: PolicyPageProps) {
	const { handle } = await params;
	const policies = await getShopPolicies();
	const policy = policies.find((p) => p.handle === handle);

	if (!policy) {
		return {
			title: `Policy Not Found | ${siteName}`,
		};
	}

	return {
		title: `${policy.title} | ${siteName}`,
		description: `Read our ${policy.title}`,
	};
}

export default async function PolicyPage({ params }: PolicyPageProps) {
	const { handle } = await params;
	const policies = await getShopPolicies();
	const policy = policies.find((p) => p.handle === handle);

	if (!policy) {
		return notFound();
	}

	return (
		<SiteShell>
			<main className={styles.main}>
				<div className={styles.container}>
					<h1 className={styles.title}>{policy.title}</h1>
					<div
						className={styles.content}
						dangerouslySetInnerHTML={{ __html: policy.body }}
					/>
				</div>
			</main>
		</SiteShell>
	);
}

export async function generateStaticParams() {
	const policies = await getShopPolicies();
	return policies.map((policy) => ({
		handle: policy.handle,
	}));
}
