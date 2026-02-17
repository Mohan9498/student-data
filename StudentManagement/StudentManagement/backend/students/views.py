import json
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Student


@csrf_exempt
def student_list_create(request):

    # GET  Get all students
    if request.method == "GET":
        students = Student.objects.all()
        data = []
        for s in students:
            data.append({
                "id": s.id,
                "name": s.name,
                "phone": s.phone,
                "age": s.age,
            })
        return JsonResponse(data, safe=False)


    # POST  Create student
    if request.method == "POST":
        body = json.loads(request.body)
        student = Student.objects.create(
            name=body.get("name"),
            phone=body.get("phone"),
            age=body.get("age")
        )
        return JsonResponse({
            "id": student.id,
            "name": student.name,
            "phone": student.phone,
            "age": student.age,
        })
    return HttpResponse(status=400)



@csrf_exempt
def student_detail(request, pk):
    student = Student.objects.get(id=pk)
    if request.method == "GET":
        return JsonResponse({
            "id": student.id,
            "name": student.name,
            "phone": student.phone,
            "age": student.age,
        })


    # PUT  Update
    if request.method == "PUT":
        body = json.loads(request.body)
        student.name = body.get("name")
        student.phone = body.get("phone")
        student.age = body.get("age")
        student.save()

        return JsonResponse({
            "id": student.id,
            "name": student.name,
            "phone": student.phone,
            "age": student.age,
        })


    # DELETE
    if request.method == "DELETE":
        student.delete()
        return HttpResponse(status=204)
    return HttpResponse(status=400)
