import json
from django.shortcuts import render
from django.http import HttpResponse, JsonResponse
from .models import Regesterform,fileupload 
from django.views.decorators.csrf import csrf_exempt
def showdata(request):
    return HttpResponse("<h1> This is my project </h1>")
def hiiii(request):
    return HttpResponse("welcome")
@csrf_exempt
def regesterdata(request):
    if request.method=="POST":
        data=json.loads(request.body.decode("utf-8"))
        firstname=data.get("firstname")
        lastname=data.get("lastname")
        email=data.get("email")
        password=data.get("password")
        confirm_password=data.get("confirm_password")
        regno=data.get("regno")
        phone=data.get("phone")
        address=data.get("address")
        Regesterform.objects.create(
            firstname=firstname,
            lastname=lastname,
            email=email,
            password=password,
            confirm_password=confirm_password,
            regno=regno,
            phone=phone,
            address=address
        )
        return JsonResponse({"message":"Data regester successfully"})
    return JsonResponse({"error":"Invalid request method"})
@csrf_exempt
def login(request):
    if request.method=="POST":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        password=data.get("password")
        user=Regesterform.objects.filter(email=email,password=password).exists()
        if user:
            return JsonResponse({"message":"Login successful"})
        else:
            return JsonResponse({"error":"Invalid email or password"})
    return JsonResponse({"error":"only POST method allowed"})

@csrf_exempt
def file(request):
    if request.method=="POST":
        email=request.POST.get("email")
        queries=request.POST.get("queries")
        documentation=request.FILES.get("Doc")
        image=request.FILES.get("image")
        medialink=request.POST.get("link")
        fileupload.objects.create(
            email=email,
            queries=queries,
            documentation=documentation,
            image=image,
            medialink=medialink
            )
        return JsonResponse({"Message":"File uploded successfully"})
    return JsonResponse ({"error":"Only post method is allowed"})
@csrf_exempt
def getalldata(request):
    if request.method=="GET":
        users=Regesterform.objects.all()
        data=[]
        for user in users:
            data.append({
                "firstname":user.firstname,
                "lastname":user.lastname,
                "email":user.email,
                "password":user.password,
                "confirm_pass":user.confirm_password,
                "reg":user.regno,
                "phone":user.phone,
                "address":user.address
            })        
        print(users)
        return JsonResponse({"Data":data})
    return JsonResponse({"Error":"Get method"})
@csrf_exempt
def deletedata(request):
    if request.method=="DELETE":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        users=Regesterform.objects.filter(email=email)
        if users.exists():
            users.delete()
            return JsonResponse({"message":"User data deleted successfully"})
        else:
            return JsonResponse({"error":"User not found"})
    return JsonResponse({"error":"Only DELETE method is allowed"})

@csrf_exempt
def updatedata(request):
    if request.method=="PUT":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        Regesterform.objects.filter(email=email).update(
            firstname=data.get("firstname"),
            lastname=data.get("lastname"),
            password=data.get("password"),
           # confirm_password=data.get("confirm_password"),
            regno=data.get("regno"),
            phone=data.get("phone"),
            address=data.get("address")
        )
        return JsonResponse({"message":"Data updated successfully"})
    return JsonResponse({"error":"Only PUT method is allowed"})

