from django.db import models

class Regesterform(models.Model):
    firstname=models.CharField(max_length=100,null=True)
    lastname=models.CharField(max_length=100,null=True)
    email=models.EmailField(unique=True,null=True)
    password=models.CharField(max_length=100,null=True)
    confirm_password=models.CharField(max_length=100,null=True)
    regno=models.CharField(max_length=100,null=True)
    phone=models.CharField(max_length=100,null=True)
    address=models.TextField(max_length=100,null=True)

class fileupload(models.Model):
    email=models.EmailField(unique=True,null=True)
    queries=models.TextField(max_length=500,null=True)
    documentation=models.FileField(upload_to='doc/',null=True,blank=True)
    image=models.ImageField(upload_to='img/',null=True,blank=True)
    medialink=models.URLField(max_length=200,null=True,blank=True)
    


