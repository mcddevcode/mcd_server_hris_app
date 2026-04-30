FROM node:20.15.0-alpine AS base

RUN apk add --no-cache \
    bash \
    curl \
    ca-certificates \
    libx11 \
    libxcomposite \
    libxrandr \
    libxtst \
    nss \
    freetype \
    ttf-freefont \
    fontconfig \
    libpng \
    libjpeg \
    libwebp \
    libvpx \
    ffmpeg

# Install Chromium secara manual
RUN apk add --no-cache chromium

# Set environment variable to skip downloading chromium
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

COPY . .

RUN npx prisma generate

RUN pnpm run build
# CMD ["sh", "-c", "ls -la /app/node_modules"]
CMD ["npm","run","start:prod"]


# # Runtime image
# FROM node:20.15.0-alpine

# # RUN apk add --no-cache \
# #     udev \
# #     ttf-freefont \
# #     chromium

# WORKDIR /app
# COPY --from=base /app ./
# COPY --from=base /app/dist ./dist
# COPY --from=base /app/prisma ./prisma
# COPY --from=base /app/node_modules ./node_modules
# COPY --from=base /app/package.json .
# CMD ["sh", "-c", "ls -la /app/node_modules"]
# CMD ["npm","run","start:prod"]
