from django.urls import path
from . import views
urlpatterns=[
    path("djangoapp/",views.showdata),
    path("dj/",views.hiiii),
    path('data/',views.regesterdata),
    path('login/',views.login),
    path('fileupload/',views.file),
    path('get/',views.getalldata),
    path('delete/',views.deletedata),
    path('update/',views.updatedata)
]
