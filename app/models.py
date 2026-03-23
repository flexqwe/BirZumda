from django.db import models
class Product(models.Model):
    image = models.ImageField()
    title = models.CharField()
    description = models.TextField()