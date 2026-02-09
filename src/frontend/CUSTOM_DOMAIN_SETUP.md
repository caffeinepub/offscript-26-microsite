# Custom Domain Setup Guide

This guide explains how to map your own custom domain (e.g., `offscript26.com` or `www.offscript26.com`) to your OFFSCRIPT'26 microsite deployed on the Internet Computer.

## What You Need to Provide

Before starting, you must have:

1. **Your domain name** - The exact domain or subdomain you want to use (e.g., `offscript26.com`, `www.offscript26.com`, or `event.offscript26.com`)
2. **Domain type preference** - Whether you want to use:
   - Root/apex domain (e.g., `offscript26.com`)
   - Subdomain (e.g., `www.offscript26.com` or `event.offscript26.com`)
3. **DNS provider information** - Who manages your domain's DNS records (e.g., Cloudflare, GoDaddy, Namecheap, Route53, etc.)
4. **Access to DNS settings** - You must be able to add DNS records to your domain

## Setup Checklist

Follow these steps in order:

### Step 1: DNS Record Configuration

Add the following DNS records to your domain via your DNS provider's control panel:

#### For Root Domain (e.g., offscript26.com):
- **Type:** A
- **Name:** `@` (or leave blank, depending on your provider)
- **Value:** Point to the Internet Computer gateway IP addresses:
  - `66.22.244.10`
  - `66.22.244.11`
  - `66.22.244.12`
  - `66.22.244.13`
- **TTL:** 3600 (or Auto)

#### For Subdomain (e.g., www.offscript26.com):
- **Type:** A
- **Name:** `www` (or your chosen subdomain)
- **Value:** Same IP addresses as above
- **TTL:** 3600 (or Auto)

#### Domain Verification Records:
Add these TXT records to verify domain ownership:

- **Type:** TXT
- **Name:** `_acme-challenge` (or as specified by the IC platform)
- **Value:** (Will be provided by the DAPLA team during setup)
- **TTL:** 3600

- **Type:** TXT
- **Name:** `_ic-domain`
- **Value:** (Will be provided by the DAPLA team during setup)
- **TTL:** 3600

### Step 2: DNS Propagation Wait

- **Expected time:** 15 minutes to 48 hours (typically 1-4 hours)
- **Check propagation:** Use tools like `https://dnschecker.org` to verify your DNS records are live globally
- **Note:** You cannot proceed until DNS records are fully propagated

### Step 3: Domain Verification

Once DNS records are propagated:

1. The Internet Computer platform will automatically verify your TXT records
2. This confirms you own the domain
3. Verification typically completes within 5-10 minutes after propagation

### Step 4: TLS Certificate Setup

After verification:

1. The IC gateway automatically provisions a TLS certificate for your domain
2. This enables HTTPS (secure connection) for your custom domain
3. Certificate issuance typically takes 5-15 minutes
4. Your site will be accessible via `https://yourdomain.com` once complete

### Step 5: Confirm Site Access

Test your custom domain:

1. Open `https://yourdomain.com` in your browser
2. Verify the site loads correctly with HTTPS (look for the padlock icon)
3. Test on multiple devices and networks
4. Confirm all pages and features work as expected

## Cloudflare-Specific Instructions

If you use Cloudflare as your DNS provider:

### DNS Records:
1. Log into your Cloudflare dashboard
2. Select your domain
3. Go to **DNS** → **Records**
4. Add the following A records:
   - **Type:** A, **Name:** `@`, **IPv4 address:** `66.22.244.10`, **Proxy status:** DNS only (gray cloud)
   - **Type:** A, **Name:** `@`, **IPv4 address:** `66.22.244.11`, **Proxy status:** DNS only (gray cloud)
   - **Type:** A, **Name:** `@`, **IPv4 address:** `66.22.244.12`, **Proxy status:** DNS only (gray cloud)
   - **Type:** A, **Name:** `@`, **IPv4 address:** `66.22.244.13`, **Proxy status:** DNS only (gray cloud)

5. Add verification TXT records as provided by DAPLA team:
   - **Type:** TXT, **Name:** `_acme-challenge`, **Content:** (provided value)
   - **Type:** TXT, **Name:** `_ic-domain`, **Content:** (provided value)

### Important Cloudflare Settings:
- **Proxy Status:** Must be set to "DNS only" (gray cloud icon), NOT "Proxied" (orange cloud)
- **SSL/TLS Mode:** Set to "Full" or "Full (strict)" in SSL/TLS settings
- **Always Use HTTPS:** Enable this setting for automatic HTTP → HTTPS redirects

## Troubleshooting

### Issue: "This site can't be reached" or DNS_PROBE_FINISHED_NXDOMAIN

**Possible causes:**
- DNS records not yet propagated (wait longer, check `dnschecker.org`)
- Incorrect DNS record values (double-check IP addresses)
- Wrong record type (must be A records, not CNAME for root domain)

**Solution:**
1. Verify DNS records are correct in your provider's dashboard
2. Wait at least 1 hour for propagation
3. Clear your browser cache and DNS cache (`ipconfig /flushdns` on Windows, `sudo dscacheutil -flushcache` on Mac)
4. Try accessing from a different network or device

### Issue: "Your connection is not private" or SSL/TLS errors

**Possible causes:**
- TLS certificate not yet issued (wait 15-30 minutes after verification)
- Cloudflare proxy enabled (must be DNS only)
- Incorrect SSL/TLS mode in Cloudflare

**Solution:**
1. Wait for certificate issuance to complete
2. If using Cloudflare, ensure proxy is disabled (gray cloud)
3. Check SSL/TLS mode is set to "Full" or "Full (strict)"

### Issue: Domain verification fails

**Possible causes:**
- TXT records not added correctly
- TXT record values contain extra spaces or quotes
- DNS propagation incomplete

**Solution:**
1. Double-check TXT record values match exactly (no extra spaces)
2. Remove any quotes around TXT record values if your DNS provider added them automatically
3. Wait for full DNS propagation before retrying verification

### Issue: Site loads but shows wrong content or errors

**Possible causes:**
- Browser cache showing old content
- DNS records pointing to wrong destination
- Multiple conflicting DNS records

**Solution:**
1. Hard refresh your browser (Ctrl+Shift+R or Cmd+Shift+R)
2. Verify only the correct A records exist (remove any old/conflicting records)
3. Check that all four IC gateway IPs are configured

## Security & Operational Notes

### Token Gating & Access Control
- The Internet Computer platform implements token gating to ensure only authorized domains can access your canister
- All claims and content associated with your account are protected by this gating mechanism
- Unauthorized domains attempting to access your canister will be blocked

### Monitoring & Maintenance
- TLS certificates are automatically renewed before expiration (no manual action required)
- DNS records are backed up quarterly with encrypted storage
- The DAPLA team provides continuous monitoring and support for custom domains
- You will be notified if any issues are detected with your domain configuration

### Best Practices
- Keep your DNS provider account secure with strong passwords and 2FA
- Document your DNS configuration for future reference
- Test your custom domain on multiple devices and browsers after setup
- Monitor your domain's SSL certificate expiration date (though auto-renewal is enabled)

## Additional Services & Support

The Internet Computer platform provides:

1. **Encrypted quarterly backups** of all DNS records
2. **Automatic certificate renewal** for TLS/SSL certificates
3. **24/7 monitoring** of domain health and accessibility
4. **DAPLA team support** for configuration assistance and troubleshooting

## Need Help?

If you encounter issues not covered in this guide:

1. Check the troubleshooting section above
2. Verify all steps in the checklist were completed in order
3. Contact the DAPLA team for assistance with:
   - Domain verification issues
   - TLS certificate problems
   - DNS configuration questions
   - Platform-specific setup guidance

---

**Note:** This guide assumes you already own a domain. If you need to purchase a domain, use registrars like Namecheap, GoDaddy, Google Domains, or Cloudflare Registrar before starting this setup process.
