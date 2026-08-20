import { defineConfig } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || undefined,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },

  schema: {
    collections: [
      {
        name: "work",
        label: "Work — Available Art",
        path: "content/work",
        format: "md",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "image",
            name: "image",
            label: "Work Page Thumbnail",
            description: "Shown in the grid on the Work page.",
            required: true,
          },
          {
            type: "image",
            name: "detailImage",
            label: "Detail Page Image (optional)",
            description:
              "Shown on this piece's detail page. Leave blank to reuse the Work Page Thumbnail.",
          },
          {
            type: "string",
            name: "palette",
            label: "Palette",
            options: [
              { value: "neutrals", label: "Neutrals" },
              { value: "vibrant", label: "Vibrant" },
            ],
            required: true,
          },
          {
            type: "string",
            name: "series",
            label: "Series (optional)",
          },
          {
            type: "string",
            name: "medium",
            label: "Medium",
            description: 'e.g. "Oil / Cold Wax" or "Mixed Media". Use "TBD" if not yet known.',
          },
          {
            type: "string",
            name: "substrate",
            label: "Substrate",
            description: 'e.g. "Panel" or "GWC". Use "TBD" if not yet known.',
          },
          {
            type: "string",
            name: "framed",
            label: "Framed / Unframed",
            options: [
              { value: "Framed", label: "Framed" },
              { value: "Unframed", label: "Unframed" },
              { value: "TBD", label: "TBD" },
            ],
          },
          {
            type: "string",
            name: "size",
            label: "Size",
            description: 'e.g. 24" x 24". Use "TBD" if not yet known.',
          },
          {
            type: "number",
            name: "price",
            label: "Price (USD)",
            description: "Leave blank for \"Price on request\".",
          },
          {
            type: "boolean",
            name: "sold",
            label: "Sold",
          },
        ],
      },
      {
        name: "aboutPage",
        label: "About Page",
        path: "content/pages",
        format: "md",
        match: { include: "about" },
        ui: {
          allowedActions: { create: false, delete: false },
        },
        fields: [
          {
            type: "string",
            name: "bioHeading",
            label: "Bio Heading",
          },
          {
            type: "image",
            name: "bioImage",
            label: "Bio Image",
          },
          {
            type: "string",
            name: "bio",
            label: "Artist Bio",
            ui: { component: "textarea" },
          },
          {
            type: "string",
            name: "cvFile",
            label: "CV File (PDF path)",
            description:
              "Upload the CV PDF via the media manager, then paste its path here, e.g. /cv/janet-starr-cv.pdf",
          },
          {
            type: "string",
            name: "statementHeading",
            label: "Statement Heading",
          },
          {
            type: "image",
            name: "statementImage",
            label: "Statement Image (unused, kept for future use)",
          },
          {
            type: "string",
            name: "statement",
            label: "Artist's Statement",
            ui: { component: "textarea" },
          },
          {
            type: "image",
            name: "portraitImage",
            label: "Portrait Image",
          },
        ],
      },
      {
        name: "contactPage",
        label: "Contact Page",
        path: "content/pages",
        format: "md",
        match: { include: "contact" },
        ui: {
          allowedActions: { create: false, delete: false },
        },
        fields: [
          {
            type: "string",
            name: "email",
            label: "Email",
          },
          {
            type: "string",
            name: "phone",
            label: "Phone",
          },
          {
            type: "string",
            name: "tourNote",
            label: "Studio Tour Note",
          },
          {
            type: "string",
            name: "instagramHandle",
            label: "Instagram Handle (displayed text)",
          },
          {
            type: "string",
            name: "instagramUrl",
            label: "Instagram URL",
          },
          {
            type: "image",
            name: "image",
            label: "Image",
          },
        ],
      },
    ],
  },
});
