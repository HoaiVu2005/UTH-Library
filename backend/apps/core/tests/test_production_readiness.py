from pathlib import Path

from django.test import SimpleTestCase
from drf_spectacular.generators import SchemaGenerator
from config.settings import prod


class ProductionReadinessTests(SimpleTestCase):
    def test_production_settings_enable_https_security_by_default(self):
        self.assertFalse(prod.DEBUG)
        self.assertTrue(prod.SECURE_SSL_REDIRECT)
        self.assertTrue(prod.SESSION_COOKIE_SECURE)
        self.assertTrue(prod.CSRF_COOKIE_SECURE)
        self.assertGreaterEqual(prod.SECURE_HSTS_SECONDS, 31_536_000)
        self.assertTrue(prod.SECURE_HSTS_INCLUDE_SUBDOMAINS)
        self.assertTrue(prod.SECURE_HSTS_PRELOAD)

    def test_docker_services_use_production_settings(self):
        compose = (Path(__file__).resolve().parents[4] / 'docker-compose.yml').read_text(encoding='utf-8')

        self.assertGreaterEqual(
            compose.count('DJANGO_SETTINGS_MODULE: "config.settings.prod"'),
            2,
        )

    def test_openapi_exposes_bearer_jwt_authentication(self):
        schema = SchemaGenerator().get_schema(request=None, public=True)

        security_schemes = schema['components']['securitySchemes']
        self.assertEqual(security_schemes['jwtAuth']['type'], 'http')
        self.assertEqual(security_schemes['jwtAuth']['scheme'], 'bearer')
        self.assertEqual(security_schemes['jwtAuth']['bearerFormat'], 'JWT')
