FROM node:14 as builder
ADD . /app
WORKDIR /app
ARG REACT_APP_SENTRY_DSN
ENV SKIP_PREFLIGHT_CHECK=true
ENV GENERATE_SOURCEMAP=false
RUN eval "$(ssh-agent -s)" \
    && ssh-add ssh_private_key_ci.pem \
    && ssh-keyscan gitlab.allabout.me >> ~/.ssh/known_hosts \
    && yarn install
RUN yarn build


FROM nginx:1.14.1
RUN mkdir /app
ADD .dappfiles/nginx/nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/build /app

EXPOSE 8080
ENTRYPOINT ["/usr/sbin/nginx"]
