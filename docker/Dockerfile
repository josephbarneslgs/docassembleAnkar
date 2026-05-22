FROM jhpyle/docassemble:latest

# Install any extra system packages
USER root
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Copy custom branding / static assets
COPY custom_static/ /usr/share/docassemble/webapp/static/custom/

# Copy custom interview questions package
COPY questions/ /usr/share/docassemble/questions/

# Copy word/pdf templates
COPY templates/ /usr/share/docassemble/templates/

# Ensure correct ownership
RUN chown -R www-data:www-data \
    /usr/share/docassemble/webapp/static/custom \
    /usr/share/docassemble/questions \
    /usr/share/docassemble/templates

USER www-data
