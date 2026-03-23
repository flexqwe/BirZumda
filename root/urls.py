from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path

from app.views import IndexView, Mahsulotview, SmartphoneView
from root import settings

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', IndexView.as_view(), name='index'),
path('mahsulot/', Mahsulotview.as_view(), name='mahsulot'),
path('smartphone/', SmartphoneView.as_view(), name='smartphone'),
]+ static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
