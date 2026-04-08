import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";
import { boundary } from "@shopify/shopify-app-react-router/server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);

  return {
    shop: session.shop,
    appUrl: "https://app.tetratrack.top",
    websiteUrl: "https://tetratrack.top",
    supportUrl: "https://tetratrack.top/support.html",
    privacyUrl: "https://tetratrack.top/privacy.html",
  };
};

export default function AppHome() {
  return (
    <s-page heading="Product Comparison Blocks">
      <s-section heading="Backend status">
        <s-stack direction="block" gap="base">
          <s-paragraph>
            This app powers the hosted backend for Product Comparison Blocks.
          </s-paragraph>
          <s-paragraph>
            The storefront comparison UI is delivered through the Shopify theme
            app extension, while this backend handles authentication, review
            requirements, and compliance webhooks.
          </s-paragraph>
        </s-stack>
      </s-section>

      <s-section heading="What this backend covers">
        <s-unordered-list>
          <s-list-item>Shopify authentication and install flow</s-list-item>
          <s-list-item>Compliance webhook handling for App Store review</s-list-item>
          <s-list-item>Hosted app URL for public app submission</s-list-item>
          <s-list-item>Support and privacy resources for merchants</s-list-item>
        </s-unordered-list>
      </s-section>

      <s-section slot="aside" heading="Resources">
        <s-paragraph>
          <s-link href="https://tetratrack.top" target="_blank">
            Tetratrack website
          </s-link>
        </s-paragraph>
        <s-paragraph>
          <s-link href="https://tetratrack.top/support.html" target="_blank">
            Support page
          </s-link>
        </s-paragraph>
        <s-paragraph>
          <s-link href="https://tetratrack.top/privacy.html" target="_blank">
            Privacy policy
          </s-link>
        </s-paragraph>
      </s-section>

      <s-section slot="aside" heading="Next deployment steps">
        <s-unordered-list>
          <s-list-item>Point app.tetratrack.top to the VPS</s-list-item>
          <s-list-item>Deploy this backend with HTTPS enabled</s-list-item>
          <s-list-item>Release the updated hosted app URLs</s-list-item>
          <s-list-item>Re-run Shopify review checks after deployment</s-list-item>
        </s-unordered-list>
      </s-section>
    </s-page>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
