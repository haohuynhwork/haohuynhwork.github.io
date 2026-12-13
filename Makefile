# Thin wrapper around pnpm scripts. Run `make` for the list.

PNPM  := pnpm
CACHE := .cache
FONTS := $(CACHE)/fonts

.DEFAULT_GOAL := help
.PHONY: help install dev build preview typecheck lint format check clean media media-preview

# Lines starting with `## ---` become section titles in `make help`.
help: ## Show this help
	@awk '/^## --- / { t = $$0; gsub(/^## --- | ---$$/, "", t); printf "\n\033[1m%s\033[0m\n", t; next } \
	  match($$0, /^[a-zA-Z0-9_.-]+:.*## /) { \
	  match($$0, /^[a-zA-Z0-9_.-]+/); n = substr($$0, 1, RLENGTH); \
	  d = $$0; sub(/.*## /, "", d); printf "  \033[36m%-16s\033[0m %s\n", n, d }' $(MAKEFILE_LIST)

## --- Setup ---
install: ## Install dependencies
	$(PNPM) install

## --- Develop ---
dev: ## Start the dev server (http://localhost:5173)
	$(PNPM) dev

build: ## Production build into dist/ (also type-checks)
	$(PNPM) build

preview: build ## Build, then serve dist/ locally
	$(PNPM) preview

## --- Quality ---
typecheck: ## Type-check without building
	$(PNPM) exec tsc -b

lint: ## Lint with oxlint
	$(PNPM) lint

format: ## Format code with oxfmt
	$(PNPM) format

check: typecheck lint ## Type-check and lint (+ formatting)
	$(PNPM) format:check

## --- Assets ---
# Project mockups + demo videos in src/media/<slug>/ (scripts/gen-media.py).
# Uses the site's own fonts from node_modules so the mockups match the site.
$(FONTS)/fonts.conf: | node_modules
	@mkdir -p $(FONTS)/files $(FONTS)/cache
	@cp node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2 \
	    node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2 $(FONTS)/files/
	@printf '<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><include ignore_missing="yes">/etc/fonts/fonts.conf</include><dir>%s</dir><cachedir>%s</cachedir></fontconfig>\n' \
	    "$(abspath $(FONTS)/files)" "$(abspath $(FONTS)/cache)" > $@

media: $(FONTS)/fonts.conf ## Regenerate project images + videos (python3, rsvg-convert, ffmpeg; ~3 min)
	@mkdir -p $(CACHE)/media
	python3 -I scripts/gen-media.py src/media $(CACHE)/media $(abspath $(FONTS)/fonts.conf)

media-preview: $(FONTS)/fonts.conf ## Render one quick still per project into .cache/media
	@mkdir -p $(CACHE)/media
	python3 -I scripts/gen-media.py src/media $(CACHE)/media $(abspath $(FONTS)/fonts.conf) preview

node_modules:
	$(PNPM) install

clean: ## Remove build output and caches
	rm -rf dist $(CACHE) node_modules/.vite node_modules/.tmp
