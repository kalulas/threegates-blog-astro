import { ogResponse, renderOgImage } from "./og-image/_render";

export async function GET() {
	return ogResponse(
		await renderOgImage({
			kicker: "Game Dev · Gaming · Life",
			title: "Welcome to ThreeGates",
		}),
	);
}
