import type { APIContext, InferGetStaticPropsType } from "astro";
import { getAllPosts } from "@/data/post";
import { getFormattedDate } from "@/utils/date";
import { ogResponse, renderOgImage } from "./_render";

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export async function GET(context: APIContext) {
	const { pubDate, title } = context.props as Props;
	const kicker = getFormattedDate(pubDate, { day: "numeric", month: "long", weekday: "long" });
	return ogResponse(await renderOgImage({ kicker, title }));
}

export async function getStaticPaths() {
	const posts = await getAllPosts();
	return posts
		.values()
		.filter(({ data }) => !data.ogImage)
		.map((post) => ({
			params: { slug: post.id },
			props: {
				pubDate: post.data.updatedDate ?? post.data.publishDate,
				title: post.data.title,
			},
		}))
		.toArray();
}
