import {
  type SimpleIcon,
  siPrisma,
  siKdeplasma,
  siLivekit,
  siWebrtc,
  siExpress,
  siNextdotjs,
  siApachekafka,
  siFfmpeg,
  siMariadb,
  siNginx,
  siOpensearch,
  siRust,
  siShadcnui,
  siSocketdotio,
  siTanstack,
  siWordpress,
} from "simple-icons";
import qt from "devicon/icons/qt/qt-original.svg";
import cmake from "devicon/icons/cmake/cmake-original.svg";
import jquery from "devicon/icons/jquery/jquery-original.svg";
import bun from "devicon/icons/bun/bun-original.svg";
import android from "devicon/icons/android/android-original.svg";
import bootstrap from "devicon/icons/bootstrap/bootstrap-original.svg";
import claudecode from "devicon/icons/claudecode/claudecode-original.svg";
import cloudflare from "devicon/icons/cloudflare/cloudflare-original.svg";
import fastapi from "devicon/icons/fastapi/fastapi-original.svg";
import java from "devicon/icons/java/java-original.svg";
import python from "devicon/icons/python/python-original.svg";
import spring from "devicon/icons/spring/spring-original.svg";
import elasticsearch from "devicon/icons/elasticsearch/elasticsearch-original.svg";
import kubernetes from "devicon/icons/kubernetes/kubernetes-original.svg";
import mongodb from "devicon/icons/mongodb/mongodb-original.svg";
import flutter from "devicon/icons/flutter/flutter-original.svg";
import laravel from "devicon/icons/laravel/laravel-original.svg";
import php from "devicon/icons/php/php-original.svg";
import docker from "devicon/icons/docker/docker-original.svg";
import figma from "devicon/icons/figma/figma-original.svg";
import gopher from "devicon/icons/go/go-original.svg";
import mysql from "devicon/icons/mysql/mysql-original.svg";
import bash from "devicon/icons/bash/bash-original.svg";
import cpp from "devicon/icons/cplusplus/cplusplus-original.svg";
import css from "devicon/icons/css3/css3-original.svg";
import html from "devicon/icons/html5/html5-original.svg";
import rabbitmq from "devicon/icons/rabbitmq/rabbitmq-original.svg";
import terraform from "devicon/icons/terraform/terraform-original.svg";
import apache from "devicon/icons/apache/apache-original.svg";
import javascript from "devicon/icons/javascript/javascript-original.svg";
import dart from "devicon/icons/dart/dart-original.svg";
import git from "devicon/icons/git/git-original.svg";
import graphql from "devicon/icons/graphql/graphql-plain.svg";
import linux from "devicon/icons/linux/linux-original.svg";
import nestjs from "devicon/icons/nestjs/nestjs-original.svg";
import nodejs from "devicon/icons/nodejs/nodejs-original.svg";
import postman from "devicon/icons/postman/postman-original.svg";
import postgresql from "devicon/icons/postgresql/postgresql-original.svg";
import react from "devicon/icons/react/react-original.svg";
import angular from "devicon/icons/angular/angular-original.svg"; // current logo; "angularjs" is the old shield
import vue from "devicon/icons/vuejs/vuejs-original.svg";
import nuxt from "devicon/icons/nuxt/nuxt-original.svg"; // current logo (nuxt.com/design-kit); "nuxtjs" is the pre-2022 one
import redis from "devicon/icons/redis/redis-original.svg";
import tailwind from "devicon/icons/tailwindcss/tailwindcss-original.svg";
import typescript from "devicon/icons/typescript/typescript-original.svg";
import vite from "devicon/icons/vitejs/vitejs-original.svg";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Full-color logos from Devicon (MIT). Keys are the tag names used in data.ts.
const LOGOS: Record<string, string> = {
  JavaScript: javascript,
  TypeScript: typescript,
  HTML: html,
  CSS: css,
  "C++": cpp,
  Bash: bash,
  Terraform: terraform,
  RabbitMQ: rabbitmq,
  React: react,
  Angular: angular,
  "Vue.js": vue,
  Vue: vue,
  Nuxt: nuxt,
  "Nuxt.js": nuxt,
  "Node.js": nodejs,
  NestJS: nestjs,
  Python: python,
  FastAPI: fastapi,
  Java: java,
  "Spring Boot": spring,
  Go: gopher,
  Gin: "/logos/gin/gin-color.svg", // CC BY 4.0, see public/logos/gin/NOTICE.md
  PHP: php,
  Laravel: laravel,
  Dart: dart,
  Flutter: flutter,
  PostgreSQL: postgresql,
  Postgres: postgresql,
  Redis: redis,
  MySQL: mysql,
  MongoDB: mongodb,
  Elasticsearch: elasticsearch,
  Valkey: "/logos/valkey/Valkey-logo.svg",
  Elysia: "/logos/elysia/elysia.svg", // see public/logos/elysia/NOTICE.md
  Wayland: "/logos/wayland/wayland.svg", // public domain, see public/logos/wayland/NOTICE.md
  GraphQL: graphql,
  "Tailwind CSS": tailwind,
  Tailwind: tailwind,
  Docker: docker,
  Kubernetes: kubernetes,
  Apache: apache,
  Cloudflare: cloudflare,
  Linux: linux,
  Git: git,
  Postman: postman,
  Figma: figma,
  "Claude Code": claudecode,
  Vite: vite,
  Bun: bun,
  Android: android,
  Bootstrap: bootstrap,
  jQuery: jquery,
  Qt: qt,
  CMake: cmake,
};

// Not in Devicon (or only as a mascot): Simple Icons marks drawn in their brand color.
const COLORED: Record<string, SimpleIcon> = {
  OpenSearch: siOpensearch,
  WordPress: siWordpress,
  Nginx: siNginx,
};

// Detailed marks that turn to mush at 16px: white glyph on a solid brand-color tile.
const TILE: Record<string, { icon: SimpleIcon; bg: string; fg: string }> = {};

// Not in Devicon: single-color marks from Simple Icons (CC0), drawn in the text color.
const MONO: Record<string, SimpleIcon> = {
  TanStack: siTanstack,
  "TanStack Start": siTanstack,
  "shadcn/ui": siShadcnui,
  Rust: siRust,
  Kafka: siApachekafka,
  FFmpeg: siFfmpeg,
  MariaDB: siMariadb,
  "Socket.IO": siSocketdotio,
  Express: siExpress,
  "Next.js": siNextdotjs,
  Prisma: siPrisma,
  LiveKit: siLivekit,
  WebRTC: siWebrtc,
  "KDE Plasma": siKdeplasma,
};

// Official brand files kept unmodified in public/logos (see NOTICE.md there);
// separate light/dark versions because these marks must not be recolored.
const BRAND: Record<string, { light: string; dark: string; title: string }> = {
  // Devicon AWS mark; the dark version swaps the navy "aws" text to white.
  AWS: {
    light: "/logos/aws/aws-on-light.svg",
    dark: "/logos/aws/aws-on-dark.svg",
    title: "AWS is a trademark of Amazon.com, Inc.",
  },
  ChatGPT: {
    light: "/logos/openai/OAI_OpenAI-Blossom_Black.svg",
    dark: "/logos/openai/OAI_OpenAI-Blossom_White.svg",
    title: "OpenAI logo is a trademark of OpenAI",
  },
  // OpenAI's brand kit has no separate Codex mark; the Blossom covers its products.
  Codex: {
    light: "/logos/openai/OAI_OpenAI-Blossom_Black.svg",
    dark: "/logos/openai/OAI_OpenAI-Blossom_White.svg",
    title: "OpenAI logo is a trademark of OpenAI",
  },
  OpenTofu: {
    light: "/logos/opentofu/on-light.svg",
    dark: "/logos/opentofu/on-dark.svg",
    title: "OpenTofu is a trademark of the Linux Foundation",
  },
};

// Wide wordmarks / padded artboards look tiny at icon size: scale them up optically.
const SCALE: Record<string, number> = { ChatGPT: 1.45, Codex: 1.45 };

export function TechIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const s = SCALE[name];
  const style = s ? { transform: `scale(${s})` } : undefined;
  const brand = BRAND[name];
  if (brand)
    return (
      <>
        <img
          src={brand.light}
          loading="lazy"
          style={style}
          alt={name}
          aria-hidden
          title={brand.title}
          className={cn("size-3.5 shrink-0 dark:hidden", className)}
        />
        <img
          src={brand.dark}
          loading="lazy"
          style={style}
          alt={name}
          aria-hidden
          title={brand.title}
          className={cn("hidden size-3.5 shrink-0 dark:block", className)}
        />
      </>
    );
  const src = LOGOS[name];
  if (src)
    return (
      <img
        src={src}
        loading="lazy"
        style={style}
        alt={name}
        aria-hidden
        className={cn("size-3.5 shrink-0 object-contain", className)}
      />
    );
  const tile = TILE[name];
  if (tile)
    return (
      <span
        aria-hidden
        className={cn(
          "grid size-3.5 shrink-0 place-items-center rounded-[3px]",
          className,
        )}
        style={{ background: tile.bg }}
      >
        <svg viewBox="0 0 24 24" className="size-[78%]" fill={tile.fg}>
          <path d={tile.icon.path} />
        </svg>
      </span>
    );
  const colored = COLORED[name];
  if (colored)
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        style={style}
        className={cn("size-3.5 shrink-0", className)}
        fill={`#${colored.hex}`}
      >
        <path d={colored.path} />
      </svg>
    );
  const mono = MONO[name];
  if (mono)
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={cn("size-3.5 shrink-0 fill-current", className)}
      >
        <path d={mono.path} />
      </svg>
    );
  return null;
}

export function TechBadge({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <Badge variant="outline" className={cn("gap-1.5", className)}>
      <TechIcon name={name} />
      {name}
    </Badge>
  );
}
