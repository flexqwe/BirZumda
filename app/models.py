from django.db import models
class Product(models.Model):
    image = models.ImageField()
    title = models.CharField()
    description = models.TextField()


class Messagi(models.Model):
    text = models.CharField()
    telephone = models.CharField()
    mavzu =models.TextField()
    habar = models.TextField()

    def __str__(self):
        return self.text
class Mahsulotlar(models.Model):
    image = models.ImageField(upload_to='products/')
    title = models.CharField(max_length=100)
    description = models.TextField()
    star_range = models.IntegerField(null=True, blank=True, default=5)

    def __str__(self):
        return self.title

class Blogdetail(models.Model):
    title = models.CharField(max_length=100)
    image = models.ImageField(upload_to='products/')
    description = models.TextField()
    def __str__(self):
        return self.title