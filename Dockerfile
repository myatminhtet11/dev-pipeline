FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json .

ENV NODE_ENV=development

RUN npm install


# Copy the rest of the source files into the image.
COPY . .

# Expose the port that the application listens on.
EXPOSE 3000

# Run the application.
CMD npm start