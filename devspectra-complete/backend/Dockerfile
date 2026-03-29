FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 5000

# Ensure uploads directory exists
RUN mkdir -p uploads/resumes uploads/job-applications uploads/general-applications

CMD ["node", "src/server.js"]
